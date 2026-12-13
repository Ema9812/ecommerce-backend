import { MercadoPagoConfig, Payment, Preference } from "mercadopago";

// Uso el access token de un USER DE PRUEBA (vendedor)
const client = new MercadoPagoConfig({
  accessToken: process.env.MP_TOKEN as string,
  options: { timeout: 5000 },
});

// URL base de la app: en local es localhost, en prod la de Vercel
const BASE_URL = process.env.APP_URL || "localhost:3000";
const IS_LOCAL = BASE_URL.startsWith("localhost");
const PROTOCOL = IS_LOCAL ? "http://" : "https://";

const pref = new Preference(client);

type CreatePrefOptions = {
  productName: string;
  productDescription: string;
  productId: string;
  productPrice: number;
  transactionId: string;
};

// Recibo data genérica para que el resto del sistema
// no tenga que saber nada de Mercado Pago
export async function createSingleProductPreference(options: CreatePrefOptions) {
  return pref.create({
    body: {
      items: [
        {
          id: options.productId,
          title: options.productName,
          description: options.productDescription,
          quantity: 1,
          currency_id: "ARS",
          unit_price: options.productPrice,
        },
      ],
      // A dónde avisa MP cuando cambia el estado del pago.
      // En local no lo mando: MP no puede llegar a localhost
      notification_url: IS_LOCAL
        ? undefined
        : PROTOCOL + BASE_URL + "/api/ipn/mercadopago",
      // Con esto después sé a qué orden pertenece el pago
      external_reference: options.transactionId,
    },
  });
}

export async function getPaymentById(id: string) {
  const payment = new Payment(client);
  return payment.get({ id });
}