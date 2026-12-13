# E-commerce: Backend

API de un e-commerce hecha con Next.js (API routes), Firestore, Airtable + Algolia, SendGrid y Mercado Pago.

## Postman

Colección con todos los endpoints: **PEGAR ACÁ LA URL DE LA COLECCIÓN**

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
