import type { NextApiRequest, NextApiResponse } from "next";
import type { AnySchema } from "yup";
import { decodificarToken } from "./jwt";
import { HttpError } from "./errors";

type HandlerConToken = (
  req: NextApiRequest,
  res: NextApiResponse,
  token: any
) => any;

export function authMiddleware(callback: HandlerConToken) {
  return function (req: NextApiRequest, res: NextApiResponse) {
    // El header llega así: "Authorization: Bearer <token>"
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).send({ message: "No hay token" });
    }

    const decodificado = decodificarToken(token);

    if (decodificado) {
      return callback(req, res, decodificado);
    } else {
      return res.status(401).send({ message: "Token incorrecto" });
    }
  };
}

// Valida data (body o query) contra un schema de yup.
// Si está mal responde 400 y devuelve null; si está bien devuelve la data ya validada
export async function validar<T>(
  schema: AnySchema<T>,
  data: unknown,
  res: NextApiResponse
): Promise<T | null> {
  try {
    return await schema.validate(data, { abortEarly: false });
  } catch (e: any) {
    res.status(400).send({ message: "Datos inválidos", errors: e.errors });
    return null;
  }
}

// Respuesta de error común para todos los endpoints
export function responderError(res: NextApiResponse, e: any) {
  if (e instanceof HttpError) {
    return res.status(e.status).send({ message: e.message });
  }
  console.error(e);
  return res.status(500).send({ message: "Error interno, probá de nuevo" });
}