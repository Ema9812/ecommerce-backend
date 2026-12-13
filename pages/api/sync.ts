import type { NextApiRequest, NextApiResponse } from "next";
import { syncProducts } from "../../controllers/products";
import { responderError } from "../../lib/middlewares";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const synced = await syncProducts();
    res.send({ synced });
  } catch (e) {
    responderError(res, e);
  }
}