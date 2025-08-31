// ----------------------------------------------------
// Archivo: src/data.js
// Propósito: Almacena los datos estáticos de la aplicación.
// ----------------------------------------------------
// Separamos los datos del componente para una mejor organización.
export const PRODUCTS = [
  { category: "Frutas", price: "$1", stocked: true, name: "Manzana" },
  { category: "Frutas", price: "$1", stocked: true, name: "Fruta del dragón" },
  { category: "Frutas", price: "$2", stocked: false, name: "Maracuyá" },
  { category: "Verduras", price: "$2", stocked: true, name: "Espinaca" },
  { category: "Verduras", price: "$4", stocked: false, name: "Calabaza" },
  { category: "Verduras", price: "$1", stocked: true, name: "Guisantes" },
  { category: "Lácteos", price: "$3", stocked: true, name: "Leche" },
  { category: "Lácteos", price: "$5", stocked: false, name: "Yogur Griego" },
  { category: "Panadería", price: "$4", stocked: true, name: "Pan Integral" },
  { category: "Panadería", price: "$3", stocked: false, name: "Croissant" },
  { category: "Panadería", price: "$6", stocked: true, name: "Baguette" },
];

const filterAndGroupProducts = (products, inStockOnly, filterText = "") => {
  const rows = [];
  let lastCategory = null;

  const filteredProducts = products.filter((product) => {
    const matchesStock = !inStockOnly || product.stocked;
    const matchesFilterText = product.name
      .toLowerCase()
      .includes(filterText.toLowerCase());
    return matchesStock && matchesFilterText;
  });

  filteredProducts.forEach((product) => {
    if (product.category !== lastCategory) {
      rows.push(product.category);
      lastCategory = product.category;
    }
    rows.push(product);
  });
  return rows;
};

console.log("--- Productos en stock únicamente ---");
const inStockRows = filterAndGroupProducts(PRODUCTS, true);
console.log(inStockRows);

console.log("\n--- Todos los productos, agrupados ---");
const allProductsRows = filterAndGroupProducts(PRODUCTS, false);
console.log(allProductsRows);

console.log("\n--- Productos que contienen 'man' y están en stock ---");
const filteredAndStocked = filterAndGroupProducts(PRODUCTS, true, "man");
console.log(filteredAndStocked);
