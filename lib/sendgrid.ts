import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);

const FROM = process.env.SENDGRID_FROM as string;

export async function enviarCodigo(email: string, code: number) {
  await sgMail.send({
    to: email,
    from: FROM,
    subject: "Tu código para ingresar",
    text: `Tu código es ${code}. Vence en 20 minutos.`,
    html: `<p>Tu código es <strong>${code}</strong>. Vence en 20 minutos.</p>`,
  });
  console.log(`Código enviado a ${email}`);
}

// Le aviso al comprador que el pago salió bien
export async function enviarPagoConfirmado(
  email: string,
  orderId: string,
  productName: string
) {
  await sgMail.send({
    to: email,
    from: FROM,
    subject: "¡Tu pago fue aprobado!",
    text: `Recibimos el pago de tu compra (${productName}). Número de orden: ${orderId}.`,
    html: `<p>Recibimos el pago de tu compra <strong>${productName}</strong>.</p><p>Número de orden: ${orderId}</p>`,
  });
}

// Aviso interno para quien tiene que preparar el envío
export async function avisarNuevaVenta(orderId: string, order: any) {
  await sgMail.send({
    to: process.env.ADMIN_EMAIL as string,
    from: FROM,
    subject: `Nueva venta: orden ${orderId}`,
    text: `Se pagó la orden ${orderId}. Producto: ${order.product.name} ($${order.product.price}). User: ${order.userId}.`,
  });
}