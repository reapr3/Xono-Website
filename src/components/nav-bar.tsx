import { NavLink } from "react-router-dom";
import "../styles/HeaderStyle.scss";

export default function Navbar() {
  return (
      <header>
        <nav className="navbar">
          <h1 className="logo">XONO</h1>

          <div className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>

          <a className="start-btn" >Get Started</a>

        </nav>
    </header>
  );
}
