// ----------------------------------------------------
// Archivo: src/components/SearchBar.jsx
// Propósito: Contiene el campo de búsqueda y el checkbox.
// ----------------------------------------------------
import React from "react";
import PropTypes from "prop-types";

function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange,
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-6">
      <div className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {/* Ícono de búsqueda en SVG */}
            <svg
              className="h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Buscar productos..."
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            value={filterText}
            onChange={(e) => onFilterTextChange(e.target.value)}
          />
        </div>
        <label className="flex items-center space-x-3">
          {/* Componente visual del checkbox toggle */}
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={inStockOnly}
              onChange={(e) => onInStockOnlyChange(e.target.checked)}
            />
            <div
              className={`block w-14 h-8 rounded-full ${
                inStockOnly ? "bg-purple-600" : "bg-gray-300"
              }`}
            ></div>
            <div
              className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${
                inStockOnly ? "transform translate-x-6" : ""
              }`}
            ></div>
          </div>
          <span className="text-gray-700 font-medium">
            Mostrar solo productos en stock
          </span>
        </label>
      </div>
    </div>
  );
}

SearchBar.propTypes = {
  filterText: PropTypes.string.isRequired,
  inStockOnly: PropTypes.bool.isRequired,
  onFilterTextChange: PropTypes.func.isRequired,
  onInStockOnlyChange: PropTypes.func.isRequired,
};

export default SearchBar;

