// src/components/ProductCard.jsx
import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="border rounded-lg p-3 relative shadow-sm hover:shadow-md transition">
      {/* Status Badge */}
      {product.isNew && (
        <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 z-10">
          NEW PRODUCT
        </span>
      )}
      {product.outOfStock && (
        <span className="absolute top-2 left-2 bg-gray-700 text-white text-xs px-2 py-1 z-10">
          OUT OF STOCK
        </span>
      )}

      {/* Product Image */}
      <div className="w-[250px] h-[300px] mb-3 flex items-center justify-center bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* Product Name */}
      <h3 className="font-semibold text-sm truncate">{product.title}</h3>

      {/* Sign In / Create Account */}
      <p className="text-xs text-gray-600">
        <Link to="/login" className="underline">
          Sign in
        </Link>{" "}
        or{" "}
        <Link to="/signup" className="underline">
          Create an account
        </Link>{" "}
        to see pricing
      </p>

      {/* Favorite Icon */}
      <div className="absolute bottom-3 right-3 cursor-pointer">
        <Heart size={20} className="text-gray-400 hover:text-red-500" />
      </div>
    </div>
  );
};

export default ProductCard;
