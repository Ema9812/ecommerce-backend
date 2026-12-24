import { productsIndex } from "../lib/algolia";
import { airtableBase } from "../lib/airtable";

export async function searchProducts(q: string, offset: number, limit: number) {
  const { hits, nbHits } = await productsIndex.search(q, {
    offset,
    length: limit,
    // solo traigo los que tienen stock
    filters: "stock > 0",
    attributesToHighlight: [],
  });

  return {
    results: hits,
    pagination: { offset, limit, total: nbHits },
  };
}

export async function getProductById(id: string): Promise<any | null> {
  try {
    return await productsIndex.getObject(id);
  } catch (e: any) {
    // Algolia tira 404 si no existe el producto
    if (e.status === 404) return null;
    throw e;
  }
}

// Airtable -> Algolia (lo llama el cron)
export async function syncProducts() {
  const records = await airtableBase("Products").select({ pageSize: 100 }).all();

  // Paso los nombres de las columnas de Airtable (con mayúscula)
  // a los nombres que usa el resto del código
  const objects = records.map((record) => ({
    objectID: record.id,
    name: record.get("Name"),
    description: record.get("Description"),
    price: record.get("Price"),
    category: record.get("Category"),
    stock: record.get("Stock") ?? 0,
    image: record.get("Image") ?? null, // link de la foto
  }));

  await productsIndex.saveObjects(objects);
  return objects.length;
}

// Devuelve todos los IDs de productos (lo usa el SSG del front)
export async function getAllProductIds(): Promise<string[]> {
  const ids: string[] = [];

  await productsIndex.browseObjects({
    attributesToRetrieve: ["objectID"],
    batch: (hits) => {
      hits.forEach((hit) => ids.push(hit.objectID));
    },
  });

  return ids;
}