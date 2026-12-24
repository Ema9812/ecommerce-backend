import { object, string, number } from "yup";

// POST /auth
export const authBodySchema = object({
  email: string().email("El email no es válido").required("Falta el email"),
});

// POST /auth/token
export const tokenBodySchema = object({
  email: string().email("El email no es válido").required("Falta el email"),
  code: number().integer().required("Falta el código"),
});

// PATCH /me (solo dejo cambiar estos datos, el email no)
export const updateMeSchema = object({
  name: string().min(1),
  phone: string(),
  address: string(),
})
  .noUnknown("Solo podés modificar name, phone y address")
  .strict(); // strict para que no borre los campos de más y tire error

// PATCH /me/address
export const addressSchema = object({
  street: string().required("Falta la calle"),
  number: string().required("Falta la altura"),
  city: string().required("Falta la ciudad"),
  province: string().required("Falta la provincia"),
  zipCode: string().required("Falta el código postal"),
})
  .noUnknown("La dirección tiene campos que no van")
  .strict();

// POST /order?productId=
export const orderQuerySchema = object({
  productId: string().required("Falta el productId"),
});