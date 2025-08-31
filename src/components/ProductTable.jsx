// ----------------------------------------------------
// Archivo: src/components/ProductTable.jsx
// Propósito: Renderiza la tabla de productos.
// ----------------------------------------------------
import React from "react";
import PropTypes from "prop-types";
import ProductCategoryRow from "./ProductCategoryRow";
import ProductRow from "./ProductRow";

function ProductTable({ products, inStockOnly }) {
  const rows = [];
  let lastCategory = null;

  // Filtra los productos según el estado 'inStockOnly'
  products
    .filter((product) => !inStockOnly || product.stocked)
    .forEach((product) => {
      // Agrega una fila de categoría si ha cambiado
      if (product.category !== lastCategory) {
        rows.push(
          <ProductCategoryRow
            category={product.category}
            key={product.category}
          />
        );
      }
      // Agrega la fila del producto
      rows.push(<ProductRow product={product} key={product.name} />);
      lastCategory = product.category;
    });

  return (
    <div className="overflow-hidden rounded-xl shadow-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
              Producto
            </th>
            <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
              Precio
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {rows.length > 0 ? (
            rows
          ) : (
            <tr>
              <td colSpan="2" className="px-6 py-4 text-center text-gray-500">
                No hay productos disponibles
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

ProductTable.propTypes = {
  products: PropTypes.arrayOf(PropTypes.object).isRequired,
  inStockOnly: PropTypes.bool.isRequired,
};

export default ProductTable;

