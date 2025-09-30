import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
    return (
      <div className="container">
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {products.map((product) => (
            <div className="col" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    );
  };  

export default ProductList;