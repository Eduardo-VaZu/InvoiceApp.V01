import React, { useState } from "react";
import PropTypes from "prop-types";
import SearchBar from "./SearchBar";
import ProductTable from "./ProductTable";

function FilterableProductTable({ products }) {
  // Estado para el texto de búsqueda
  const [filterText, setFilterText] = useState("");
  // Estado para el checkbox
  const [inStockOnly, setInStockOnly] = useState(false);

  // Filtramos los productos según el estado actual
  const filteredProducts = products.filter((product) => {
    // Convierte a minúsculas para una búsqueda sin distinción de mayúsculas y minúsculas
    const matchesText = product.name
      .toLowerCase()
      .includes(filterText.toLowerCase());
    // Condición para mostrar solo los productos en stock
    const matchesStock = !inStockOnly || product.stocked;
    return matchesText && matchesStock;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl bg-clip-text text-shadow-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
            Mercado Fresco
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Los mejores productos agrícolas directamente a tu mesa
          </p>
        </div>

        {/* Pasamos las funciones de actualización del estado como props a SearchBar */}
        <SearchBar
          filterText={filterText}
          inStockOnly={inStockOnly}
          onFilterTextChange={setFilterText}
          onInStockOnlyChange={setInStockOnly}
        />

        {/* Pasamos los productos filtrados a ProductTable */}
        <ProductTable products={filteredProducts} inStockOnly={inStockOnly} />

        <div className="mt-8 text-center">
          <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            Realizar Pedido
          </button>
        </div>
      </div>
    </div>
  );
}

FilterableProductTable.propTypes = {
  products: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default FilterableProductTable;
