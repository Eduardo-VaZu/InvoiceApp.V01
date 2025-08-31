// ----------------------------------------------------
// Archivo: src/App.jsx
// Propósito: El componente principal que une todo.
// ----------------------------------------------------
import React from "react";
import Layout from "./components/Layout";
import FilterableProductTable from "./components/FilterableProductTable";
import { PRODUCTS } from "./data";

function App() {
  return (
    <Layout>
      <FilterableProductTable products={PRODUCTS} />
    </Layout>
  );
}

export default App;

