import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/HeaderStyle.scss";
export default function Navbar() {

  const [isOpen, SetIsOpen] = useState(false);
  const ToggleOpen = () =>{
    SetIsOpen(!isOpen);
  }
  return (
      <header>
        <nav className="navbar">
          <h1 className="logo">XONO</h1>

          <div className={`nav-links ${isOpen ? "open" : ""}`}>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>

          <a className="start-btn" >Get Started</a>

          <div className={`manu-icon ${isOpen ? "open" : ""}`} onClick={ToggleOpen}>
            <div className="line line1"></div>
            <div className="line line2" ></div>
            <div className="line line3" ></div>
          </div>
        </nav>
    </header>
  );
}
