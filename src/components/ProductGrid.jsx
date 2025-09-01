import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let ignore = false; // prevents setting state twice in StrictMode

    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        if (!ignore) {
          setProducts(data);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();

    return () => {
      ignore = true; // cleanup ensures no duplicate setting
    };
  }, []);

  return (
    <div className="grid grid-cols-3 gap-6">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <p className="col-span-3 text-center text-gray-500">
          Loading products...
        </p>
      )}
    </div>
  );
};

export default ProductGrid;
