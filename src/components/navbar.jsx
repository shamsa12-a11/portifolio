import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-4 px-8 bg-gray-900 text-white fixed w-full z-10 shadow">
      {/* Left side: Logo / Name */}
      <div className="text-2xl font-bold">
        portifolio
      </div>
      
      {/* Right side: Links */}
      <ul className="flex gap-6">
        <li><a href="#about" className="hover:text-gray-400">About</a></li>
        <li><a href="#skills" className="hover:text-gray-400">Skills</a></li>
        <li><a href="#projects" className="hover:text-gray-400">Projects</a></li>
        <li><a href="#contact" className="hover:text-gray-400">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
