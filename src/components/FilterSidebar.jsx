import React from "react";
import { ChevronDown } from "lucide-react";

const filterOptions = [
  "IDEAL FOR",
  "OCCASION",
  "WORK",
  "FABRIC",
  "SEGMENT",
  "SUITABLE FOR",
  "RAW MATERIALS",
  "PATTERN",
];

const FilterSidebar = () => {
  return (
    <div>
      {/* Customizable Checkbox */}
      <div className="flex items-center mb-4">
        <input type="checkbox" id="customizable" className="mr-2" />
        <label htmlFor="customizable" className="font-semibold uppercase">
          Customizable
        </label>
      </div>

      {/* Divider */}
      <hr className="mb-4" />

      {/* Filter Sections */}
      {filterOptions.map((option, idx) => (
        <div key={idx} className="mb-4">
          <div className="flex justify-between items-center cursor-pointer">
            <span className="font-bold uppercase text-sm">{option}</span>
            <ChevronDown size={18} />
          </div>
          <p className="text-sm text-gray-600">All</p>
          <hr className="mt-2" />
        </div>
      ))}
    </div>
  );
};

export default FilterSidebar;
