import type { NextApiRequest, NextApiResponse } from "next";
import { authMiddleware, responderError } from "../../../lib/middlewares";
import { getMyOrders } from "../../../controllers/orders";

async function handler(req: NextApiRequest, res: NextApiResponse, token: any) {
  if (req.method !== "GET") {
    return res.status(405).send({ message: "Método no permitido" });
  }

  try {
    const orders = await getMyOrders(token.userId);
    res.send({ results: orders });
  } catch (e) {
    responderError(res, e);
  }
}

export default authMiddleware(handler);