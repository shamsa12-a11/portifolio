import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900 text-white shadow">
      <div className="flex  justify-between px-20 items-center gap-4 md:gap-8 py-4  md:px-8">
        
        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-bold">
          Portfolio
        </h1>

        {/* Links */}
        <ul className="flex gap-3 md:gap-6">
          <li>
            <a href="#about" className="text-sm md:text-base hover:text-gray-400">
              About
            </a>
          </li>
          <li>
            <a href="#skills" className="text-sm md:text-base hover:text-gray-400">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="text-sm md:text-base hover:text-gray-400">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="text-sm md:text-base hover:text-gray-400">
              Contact
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
