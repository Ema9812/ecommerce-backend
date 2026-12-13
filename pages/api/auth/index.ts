import type { NextApiRequest, NextApiResponse } from "next";
import { sendCode } from "../../../controllers/auth";
import { validar, responderError } from "../../../lib/middlewares";
import { authBodySchema } from "../../../lib/schemas";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).send({ message: "Método no permitido" });
  }

  const body = await validar(authBodySchema, req.body, res);
  if (!body) return;

  try {
    await sendCode(body.email);
    res.send({ message: "Te mandamos el código por email" });
  } catch (e) {
    responderError(res, e);
  }
}