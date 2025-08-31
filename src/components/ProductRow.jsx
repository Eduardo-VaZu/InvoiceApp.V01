// ----------------------------------------------------
// Archivo: src/components/ProductRow.jsx
// Propósito: Muestra una fila individual de un producto.
// ----------------------------------------------------
import React from "react";
import PropTypes from "prop-types";

function ProductRow({ product }) {
  // Renderizado condicional del nombre del producto
  const name = product.stocked ? (
    product.name
  ) : (
    // Si el producto no está en stock, lo muestra en rojo y tachado
    <span className="text-red-500 font-medium line-through">
      {product.name}
    </span>
  );

  return (
    <tr className="transform transition-all hover:scale-[1.01] hover:shadow-md even:bg-gray-50">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {name}
        {/* Condición para mostrar la etiqueta "AGOTADO" */}
        {!product.stocked && (
          <span className="ml-2 px-2 py-0.5 text-xs font-bold bg-red-100 text-red-800 rounded-full">
            AGOTADO
          </span>
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">
        {product.price}
      </td>
    </tr>
  );
}

ProductRow.propTypes = {
  product: PropTypes.shape({
    stocked: PropTypes.bool.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProductRow;