import { useState } from "react";
import "./Navbar.css";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function toggltMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* LOGO */}
        <div className="navbar-logo">
          <span>🗳️</span>
          <h2>Pollify</h2>
        </div>

        {/* Navigation Links */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="/">Home</a>
          <a href="/explore">Explore Polls</a>
          <a href="/create-poll">Create Poll</a>
        </nav>

        {/* Authentication Buttons */}
        <div className={`navbar-auth ${menuOpen ? "active" : ""}`}>
          <button className="login-btn">Login</button>
          <button className="signup-btn">Signup</button>
        </div>

        {/* Mobile Menu Button */}
        <button className="menu-toggle" onClick={toggltMenu}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
export default Navbar;
