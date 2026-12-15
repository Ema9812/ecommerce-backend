import type { NextApiRequest, NextApiResponse } from "next";
import { getAllProductIds } from "../../../controllers/products";
import { responderError } from "../../../lib/middlewares";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).send({ message: "Método no permitido" });
  }

  try {
    const ids = await getAllProductIds();
    res.send(ids);
  } catch (e) {
    responderError(res, e);
  }
}