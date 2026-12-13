import type { NextApiRequest, NextApiResponse } from "next";
import { generateToken } from "../../../controllers/auth";
import { validar, responderError } from "../../../lib/middlewares";
import { tokenBodySchema } from "../../../lib/schemas";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).send({ message: "Método no permitido" });
  }

  const body = await validar(tokenBodySchema, req.body, res);
  if (!body) return;

  try {
    const token = await generateToken(body.email, body.code);
    res.send({ token });
  } catch (e) {
    responderError(res, e);
  }
}