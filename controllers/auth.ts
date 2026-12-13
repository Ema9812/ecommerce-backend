import { randomInt } from "crypto";
import { Auth } from "../models/auth";
import { User } from "../models/user";
import { enviarCodigo } from "../lib/sendgrid";
import { generarToken } from "../lib/jwt";
import { HttpError } from "../lib/errors";

export async function findOrCreateAuth(email: string) {
  const cleanEmail = Auth.cleanEmail(email);
  const auth = await Auth.findByEmail(cleanEmail);

  if (auth) return auth;

  // Si no existe el auth, creo también el user
  const newUser = await User.createNewUser({ email: cleanEmail });
  const newAuth = await Auth.createNewAuth({
    email: cleanEmail,
    userId: newUser.id,
    code: null,
    expires: new Date(),
  });
  return newAuth;
}

export async function sendCode(email: string) {
  const auth = await findOrCreateAuth(email);

  const code = randomInt(10000, 100000); // código de 5 cifras
  const expires = new Date(Date.now() + 20 * 60 * 1000); // vence en 20 min

  auth.data.code = code;
  auth.data.expires = expires;
  await auth.push();

  await enviarCodigo(auth.data.email, code);
  return true;
}

export async function generateToken(email: string, code: number) {
  const auth = await Auth.findByEmailAndCode(email, code);
  if (!auth) {
    throw new HttpError(401, "Email o código incorrecto");
  }
  if (auth.isCodeExpired()) {
    throw new HttpError(401, "El código expiró");
  }

  // Invalido el código para que no se pueda usar dos veces
  auth.data.code = null;
  auth.data.expires = new Date();
  await auth.push();

  return generarToken({ userId: auth.data.userId });
}