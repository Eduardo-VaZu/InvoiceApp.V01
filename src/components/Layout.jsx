// ----------------------------------------------------
// Archivo: src/components/Layout.jsx
// Propósito: Define el diseño principal de la aplicación.
// ----------------------------------------------------
import React from "react";
import PropTypes from "prop-types";

// Componente Layout: Encapsula el diseño general de la aplicación,
// como el encabezado, el cuerpo principal y el pie de página.
const Layout = ({ children }) => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <main className="container mx-auto px-4 py-8">{children}</main>
      <footer className="p-4 text-center mt-8 text-gray-500">
        &copy; {new Date().getFullYear()} Mi App. Todos los derechos reservados.
      </footer>
    </div>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
