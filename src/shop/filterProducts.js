// TODO (parte 1): filtrar el catálogo del cliente. Es una función PURA: no muta `products`.
//
//   query     texto que se busca en el nombre; sin distinguir mayúsculas y sin espacios en los bordes ("" no filtra)
//   category  nombre de una categoría; "all" (o "") no filtra
//   maxPrice  precio máximo en CÉNTIMOS, inclusive; null no filtra
//
// Los tres filtros se COMBINAN: un producto aparece solo si cumple todos los que están activos.
// Devuelve un arreglo nuevo con el orden original. Pista: src/test/filterProducts.test.js.
export function filterProducts(products, { query = "", category = "all", maxPrice = null } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return products.filter((product) =>
    product.name.toLowerCase().includes(normalizedQuery) &&
    (category === "all" || category === "" || product.category === category) &&
    (maxPrice === null || product.price <= maxPrice)
  );
}
