import React from "react";
import { FaSearch, FaHeart, FaShoppingBag, FaUser } from "react-icons/fa";
import { MdApps } from "react-icons/md";

const Header = () => {
  return (
    <header>
      {/* Top bar */}
      <div className="bg-black text-red-500 text-sm flex justify-center gap-10 py-1">
        <div className="flex items-center gap-1">
          <MdApps /> Lorem ipsum dolor
        </div>
        <div className="flex items-center gap-1">
          <MdApps /> Lorem ipsum dolor
        </div>
        <div className="flex items-center gap-1">
          <MdApps /> Lorem ipsum dolor
        </div>
      </div>

      {/* Middle section (logo + icons) */}
      <div className="flex justify-between items-center px-10 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold">LOGO</div>

        {/* Right icons */}
        <div className="flex items-center gap-6 text-xl text-gray-800">
          <FaSearch />
          <FaHeart />
          <FaShoppingBag />
          <FaUser />
          <span className="text-base font-semibold">ENG ▼</span>
        </div>
      </div>

      {/* Navigation menu with bottom border */}
      <nav className="flex justify-center gap-12 font-semibold py-3 border-b border-black">
        <a href="#">SHOP</a>
        <a href="#">SKILLS</a>
        <a href="#">STORIES</a>
        <a href="#">ABOUT</a>
        <a href="#">CONTACT US</a>
      </nav>
    </header>
  );
};

export default Header;
