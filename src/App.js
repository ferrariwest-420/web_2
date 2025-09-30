import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import ProductList from "./components/ProductList";

const App = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data)); // Убрал .products
  }, []);

  return (
    <div className="container">
      <Header title="Fake Store" />
      <ProductList products={products} />
    </div>
  );
};

export default App;