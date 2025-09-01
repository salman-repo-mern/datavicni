import React, { useState } from "react";
import "./index.css";

const Navbar=()=> {
  const [isOpened, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="header">
      <div className="logo">
        <a href="#home">
          <img src="https://datavinci.services/wp-content/uploads/2023/08/Tracking-Rate-2023-08-16T162045.763.png" alt="logo" className="image-logo"/>
        </a>
      </div>

      <ul className={`nav-links ${isOpened ? "open" : ""}`}>
        <li onClick={closeMenu}><a href="#home">Home</a></li>
        <li onClick={closeMenu}><a href="#about">About</a></li>
        <li onClick={closeMenu}><a href="#service">Services</a></li>
        <li onClick={closeMenu}><a href="#card">Card</a></li>
      </ul>

      <div className="hamburger" onClick={() => setIsOpen(!isOpened)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
}
export default Navbar