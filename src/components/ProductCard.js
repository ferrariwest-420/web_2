import React from "react";

const ProductCard = ({ product }) => {
    return (
      <div className="card h-100 shadow-sm">
        <img
          src={product.image}
          className="card-img-top p-3"
          alt={product.title}
          style={{ height: "200px", objectFit: "contain" }}
        />
        <div className="card-body">
          <h5 className="card-title fw-bold">{product.title}</h5>
          <p className="card-text text-muted">
            {product.description.substring(0, 100)}...
          </p>
          <h6 className="text-primary">${product.price}</h6>
        </div>
      </div>
    );
  };
  

export default ProductCard;