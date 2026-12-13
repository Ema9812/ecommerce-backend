import type { NextApiRequest, NextApiResponse } from "next";
import { getProductById } from "../../../controllers/products";
import { responderError } from "../../../lib/middlewares";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).send({ message: "Método no permitido" });
  }

  try {
    const product = await getProductById(req.query.id as string);
    if (!product) {
      return res.status(404).send({ message: "No existe el producto" });
    }
    res.send(product);
  } catch (e) {
    responderError(res, e);
  }
}