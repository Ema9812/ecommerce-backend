import type { NextApiRequest, NextApiResponse } from "next";
import { authMiddleware, validar, responderError } from "../../../lib/middlewares";
import { updateAddress } from "../../../controllers/users";
import { addressSchema } from "../../../lib/schemas";

async function handler(req: NextApiRequest, res: NextApiResponse, token: any) {
  if (req.method !== "PATCH") {
    return res.status(405).send({ message: "Método no permitido" });
  }

  const body = await validar(addressSchema, req.body, res);
  if (!body) return;

  try {
    const me = await updateAddress(token.userId, body);
    res.send(me);
  } catch (e) {
    responderError(res, e);
  }
}

export default authMiddleware(handler);