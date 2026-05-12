import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="container">
        <nav>
           <a href="/#home" className="navbar-brand">
            VG
          </a>

          <ul className={`nav-list ${menuOpen ? "active" : ""}`}>
            <li className="nav-item">
              <a href="/#home" className="nav-link" >home</a>
            </li>
            <li className="nav-item">
              <a href="/#about" className="nav-link">about</a>
            </li>
            <li className="nav-item">
              <a href="/#skills" className="nav-link" >skills</a>
            </li>
            <li className="nav-item">
              <a href="/#experience" className="nav-link" >experience</a>
            </li>
            <li className="nav-item">
              <a href="/#projects" className="nav-link" >projects</a>
            </li>
            <li className="nav-item">
              <a href="/#contact" className="nav-link" >contact</a>
            </li>
          </ul>

          <div
            className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
