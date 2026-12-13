import { Order } from "../models/order";
import { User } from "../models/user";
import { getProductById } from "./products";
import { createSingleProductPreference, getPaymentById } from "../lib/mercadopago";
import { enviarPagoConfirmado, avisarNuevaVenta } from "../lib/sendgrid";
import { HttpError } from "../lib/errors";

export async function createOrder(userId: string, productId: string) {
  const product = await getProductById(productId);
  if (!product) {
    throw new HttpError(404, "No existe el producto");
  }
  if (!product.stock || product.stock <= 0) {
    throw new HttpError(400, "El producto no tiene stock");
  }

  // 1. Creo la orden en mi base
  const order = await Order.createNewOrder({
    userId,
    productId,
    product: { name: product.name, price: product.price },
    status: "pending",
    createdAt: new Date(),
  });

  // 2. Creo la preferencia en MP con el id de la orden como external_reference
  const pref = await createSingleProductPreference({
    productId,
    productName: product.name,
    productDescription: product.description || "",
    productPrice: product.price,
    transactionId: order.id,
  });

  order.data.preferenceId = pref.id;
  await order.push();

  return { url: pref.init_point, orderId: order.id };
}

export async function getMyOrders(userId: string) {
  return Order.findByUserId(userId);
}

export async function getOrder(userId: string, orderId: string) {
  const order = new Order(orderId);
  await order.pull();

  // Si no existe o es de otro user, respondo lo mismo
  if (!order.data || order.data.userId !== userId) {
    throw new HttpError(404, "No existe la orden");
  }
  return { id: order.id, ...order.data };
}

// Lo llama el IPN de MP
export async function processPayment(paymentId: string) {
  // No confío en el aviso: busco el pago en la API de MP
  const payment = await getPaymentById(paymentId);
  if (payment.status !== "approved") return false;

  const orderId = payment.external_reference;
  if (!orderId) return false;

  const order = new Order(orderId);
  await order.pull();
  if (!order.data) {
    console.warn(`La orden ${orderId} no existe`);
    return false;
  }

  // MP puede avisar varias veces del mismo pago
  if (order.data.status === "paid") return false;

  order.data.status = "paid";
  order.data.paidAt = new Date();
  order.data.payment = {
    id: String(payment.id),
    status: payment.status,
    method: payment.payment_method_id ?? null,
    amount: payment.transaction_amount ?? null,
  };
  await order.push();

  // Aviso al comprador y al que tiene que procesar la venta
  const user = new User(order.data.userId);
  await user.pull();
  await enviarPagoConfirmado(user.data.email, order.id, order.data.product.name);
  await avisarNuevaVenta(order.id, order.data);

  return true;
}