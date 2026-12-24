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