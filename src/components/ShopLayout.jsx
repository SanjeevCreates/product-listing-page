import React from "react";
import FilterSidebar from "./FilterSidebar";
import ProductGrid from "./ProductGrid";

const ShopLayout = () => {
  return (
    <div className="flex w-full px-6 mt-6">
      {/* Filter Sidebar (30%) */}
      <div className="w-1/3 pr-6 border-r">
        <FilterSidebar />
      </div>

      {/* Product Grid (70%) */}
      <div className="w-2/3 pl-6">
        <ProductGrid />
      </div>
    </div>
  );
};

export default ShopLayout;
