import React from "react";
import { ChevronLeft, ChevronDown } from "lucide-react";

const FilterBar = () => {
  return (
    <div className="flex items-center justify-between border-t border-b py-4 px-6">
      {/* Left Section */}
      <div className="flex items-center space-x-6">
        <span className="font-bold">3425 ITEMS</span>
        <button className="flex items-center text-gray-500 hover:text-black">
          <ChevronLeft className="w-4 h-4 mr-1" />
          <span className="underline">HIDE FILTER</span>
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-2">
        <span className="font-bold">RECOMMENDED</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </div>
  );
};

export default FilterBar;
