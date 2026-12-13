import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET as string;

export function generarToken(data: object) {
  return jwt.sign(data, SECRET);
}

export function decodificarToken(token: string): any {
  try {
    return jwt.verify(token, SECRET);
  } catch (e) {
    console.error("Token incorrecto");
    return null;
  }
}
