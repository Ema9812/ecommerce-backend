import test from "ava";
import { getOffsetAndLimit } from "../lib/requests";

test("usa 10 y 0 por defecto si no vienen limit ni offset", (t) => {
  const req: any = { query: {} };
  t.deepEqual(getOffsetAndLimit(req), { limit: 10, offset: 0 });
});

test("no deja pasar un limit mayor al máximo", (t) => {
  const req: any = { query: { limit: "500", offset: "20" } };
  t.deepEqual(getOffsetAndLimit(req), { limit: 100, offset: 20 });
});

test("un offset negativo se convierte en 0", (t) => {
  const req: any = { query: { limit: "5", offset: "-3" } };
  t.deepEqual(getOffsetAndLimit(req), { limit: 5, offset: 0 });
});