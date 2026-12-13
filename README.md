# E-commerce: Backend

API de un e-commerce hecha con Next.js (API routes), Firestore, Airtable + Algolia, SendGrid y Mercado Pago.

## Postman

API deployada en Vercel: https://ecommerce-backend-ochre-pi.vercel.app

Colección con todos los endpoints: https://github.com/Ema9812/ecommerce-backend/blob/main/ecommerce-api.postman_collection.json

Para importarla: en Postman, **Import → Link** y pegá el link "Raw" del archivo:
https://raw.githubusercontent.com/Ema9812/ecommerce-backend/main/ecommerce-api.postman_collection.json

Para los endpoints con login:

1. `POST /api/auth` con tu email.
2. `POST /api/auth/token` con el email y el código que te llega por mail (revisá Spam).
3. Copiá el token y pegalo en la variable `token` de la colección (pestaña **Variables**).

El pago se prueba con usuarios de prueba de Mercado Pago: la orden se crea con el vendedor de prueba y se paga con un comprador de prueba. Cuando Mercado Pago avisa al IPN, la orden pasa a `paid`, se le manda un mail al comprador y otro de aviso interno de la venta.

## Endpoints

| Método | Ruta | Descripción |
| --- | --- | --- |
| POST | /api/auth | Recibe `{ email }`, crea el user si no existe y le manda un código |
| POST | /api/auth/token | Recibe `{ email, code }` y devuelve un token |
| GET | /api/me | Datos del user del token |
| PATCH | /api/me | Modifica `name` y/o `phone` |
| PATCH | /api/me/address | Modifica la dirección |
| GET | /api/search?q=&offset=0&limit=10 | Busca productos con stock |
| GET | /api/products/:id | Data de un producto |
| POST | /api/order?productId=:id | Crea la orden y devuelve `{ url, orderId }` de Mercado Pago |
| GET | /api/me/orders | Mis órdenes |
| GET | /api/order/:orderId | Una orden con su estado |
| POST | /api/ipn/mercadopago | Aviso de Mercado Pago cuando se paga |
| GET | /api/sync | Sincroniza Airtable -> Algolia (cron) |

Los endpoints que necesitan login llevan el header `Authorization: Bearer <token>`.

## Tests

```bash
pnpm test
```
