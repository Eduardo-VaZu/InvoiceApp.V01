// ----------------------------------------------------
// Archivo: src/components/ProductCategoryRow.jsx
// Propósito: Muestra la fila del encabezado de la categoría de productos.
// ----------------------------------------------------
import React from "react";
import PropTypes from "prop-types";

function ProductCategoryRow({ category }) {
  return (
    <tr className="bg-gradient-to-r from-indigo-500 to-purple-600">
      <th
        colSpan="2"
        className="px-6 py-3 text-left text-sm font-bold text-white uppercase tracking-wider"
      >
        {category}
      </th>
    </tr>
  );
}

ProductCategoryRow.propTypes = {
  category: PropTypes.string.isRequired,
};

export default ProductCategoryRow;
