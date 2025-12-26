import React, { useState } from "react";
import Logo from "../assets/logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="header">
      {/* Left menu */}
      <ul className="menu desktop">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#service">Service</a></li>
      </ul>

      {/* Logo */}
      <div className="logo">
        <img src={Logo} alt="logo" />
      </div>

      {/* Right menu */}
      <ul className="menu desktop">
        <li><a href="#project">Project</a></li>
        <li><a href="#resume">Resume</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      {/* Hamburger */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaBars />}
      </div>

      {/* Mobile menu */}
      <ul className={open ? "menu mobile open" : "menu mobile"}>
        <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
        <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
        <li><a href="#service" onClick={() => setOpen(false)}>Service</a></li>
        <li><a href="#project" onClick={() => setOpen(false)}>Project</a></li>
        <li><a href="#resume" onClick={() => setOpen(false)}>Resume</a></li>
        <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
      </ul>
    </nav>
  );
};

export default Header;
