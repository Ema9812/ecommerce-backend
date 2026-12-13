import type { NextApiRequest, NextApiResponse } from "next";
import { processPayment } from "../../../controllers/orders";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // MP puede avisar de dos formas:
  // por query (?topic=payment&id=123) o por body ({ type: "payment", data: { id } })
  const topic = req.query.topic || req.query.type || req.body?.type;
  const id = req.query.id || req.query["data.id"] || req.body?.data?.id;

  try {
    if (topic === "payment" && id) {
      await processPayment(String(id));
    }
  } catch (e) {
    // por ejemplo con "Simular notificación" el pago no existe
    console.error("Error procesando el IPN", e);
  }

  // Le respondo siempre 200 para que MP no siga reintentando
  res.status(200).send({ received: true });
}