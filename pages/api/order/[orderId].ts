import type { NextApiRequest, NextApiResponse } from "next";
import { authMiddleware, responderError } from "../../../lib/middlewares";
import { getOrder } from "../../../controllers/orders";

async function handler(req: NextApiRequest, res: NextApiResponse, token: any) {
  if (req.method !== "GET") {
    return res.status(405).send({ message: "Método no permitido" });
  }

  try {
    const order = await getOrder(token.userId, req.query.orderId as string);
    res.send(order);
  } catch (e) {
    responderError(res, e);
  }
}

export default authMiddleware(handler);