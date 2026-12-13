import type { NextApiRequest, NextApiResponse } from "next";
import { authMiddleware, validar, responderError } from "../../../lib/middlewares";
import { createOrder } from "../../../controllers/orders";
import { orderQuerySchema } from "../../../lib/schemas";

async function handler(req: NextApiRequest, res: NextApiResponse, token: any) {
  if (req.method !== "POST") {
    return res.status(405).send({ message: "Método no permitido" });
  }

  const query = await validar(orderQuerySchema, req.query, res);
  if (!query) return;

  try {
    const result = await createOrder(token.userId, query.productId);
    res.send(result);
  } catch (e) {
    responderError(res, e);
  }
}

export default authMiddleware(handler);