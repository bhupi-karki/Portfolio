import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-6 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">

      
        <div className="flex items-center space-x-3">
          <img src="/logo.png" alt="Logo" className="logo-img" />
          <span className="logo-text hidden sm:block">Bhupee Karkee</span>
        </div>

        
        <div className="hidden md:flex space-x-10">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      
      {menuOpen && (
        <div className="md:hidden bg-dark-100 px-6 pt-4 pb-6 space-y-4 text-center">
          <a href="#home" className="nav-link block">Home</a>
          <a href="#about" className="nav-link block">About</a>
          <a href="#skills" className="nav-link block">Skills</a>
          <a href="#projects" className="nav-link block">Projects</a>
          <a href="#contact" className="nav-link block">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
