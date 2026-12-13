import type { NextApiRequest, NextApiResponse } from "next";
import { searchProducts } from "../../controllers/products";
import { getOffsetAndLimit } from "../../lib/requests";
import { responderError } from "../../lib/middlewares";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).send({ message: "Método no permitido" });
  }

  const q = (req.query.q as string) || "";
  const { offset, limit } = getOffsetAndLimit(req);

  try {
    const result = await searchProducts(q, offset, limit);
    res.send(result);
  } catch (e) {
    responderError(res, e);
  }
}