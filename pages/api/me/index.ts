import type { NextApiRequest, NextApiResponse } from "next";
import { authMiddleware, validar, responderError } from "../../../lib/middlewares";
import { getMe, updateMe } from "../../../controllers/users";
import { updateMeSchema } from "../../../lib/schemas";

async function handler(req: NextApiRequest, res: NextApiResponse, token: any) {
  try {
    if (req.method === "GET") {
      const me = await getMe(token.userId);
      return res.send(me);
    }

    if (req.method === "PATCH") {
      const body = await validar(updateMeSchema, req.body, res);
      if (!body) return;
      const me = await updateMe(token.userId, body);
      return res.send(me);
    }

    res.status(405).send({ message: "Método no permitido" });
  } catch (e) {
    responderError(res, e);
  }
}

export default authMiddleware(handler);