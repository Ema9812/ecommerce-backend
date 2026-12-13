import test from "ava";
import { authBodySchema, tokenBodySchema, updateMeSchema, addressSchema } from "../lib/schemas";

test("authBodySchema acepta un email válido", async (t) => {
  const body = await authBodySchema.validate({ email: "ema@test.com" });
  t.is(body.email, "ema@test.com");
});

test("authBodySchema rechaza un email inválido", async (t) => {
  await t.throwsAsync(() => authBodySchema.validate({ email: "cualquiera" }));
});

test("tokenBodySchema convierte el código que llega como texto a número", async (t) => {
  const body = await tokenBodySchema.validate({ email: "ema@test.com", code: "12345" });
  t.is(body.code, 12345);
});

test("updateMeSchema no deja cambiar el email", async (t) => {
  await t.throwsAsync(() => updateMeSchema.validate({ email: "otro@test.com" }));
});

test("addressSchema pide todos los campos", async (t) => {
  await t.throwsAsync(() => addressSchema.validate({ street: "Falsa" }));
});