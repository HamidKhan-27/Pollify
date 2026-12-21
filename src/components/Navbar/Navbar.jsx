import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { useAuth } from "../../context/AuthContext";
import { auth } from "../../firebase/firebase";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user, loading } = useAuth();

  useEffect(() => {
    function handleOutsideClick(event) {
      if (!event.target.closest(".profile-wrapper")) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
    setProfileOpen(false);
  }

  async function handleLogout() {
    try {
      await signOut(auth);
      setProfileOpen(false);
      setMenuOpen(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
    setProfileOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span>🗳️</span>
          <h2>Pollify</h2>
        </Link>

        {/* Navigation Links */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/explore" onClick={closeMenu}>
            Explore Polls
          </Link>

          <Link to="/create-poll" onClick={closeMenu}>
            Create Poll
          </Link>

          {user && !user.isAnonymous && user.emailVerified && (
            <Link to="/my-polls" onClick={closeMenu}>
              My Polls
            </Link>
          )}
        </nav>

        {/* Authentication Section */}
        <div className={`navbar-auth ${menuOpen ? "active" : ""}`}>
          {loading ? null : !user || user.isAnonymous ? (
            <>
              <Link to="/login" className="login-btn" onClick={closeMenu}>
                Login
              </Link>

              <Link to="/signup" className="signup-btn" onClick={closeMenu}>
                Sign Up
              </Link>
            </>
          ) : (
            <div className="profile-wrapper">
              <button
                className="profile-btn"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setProfileOpen((prev) => !prev);
                }}
                aria-label="Open profile menu"
                aria-expanded={profileOpen}
              >
                {user.displayName
                  ? user.displayName.charAt(0).toUpperCase()
                  : user.email?.charAt(0).toUpperCase() || "U"}
              </button>

              {profileOpen && (
                <div className="profile-dropdown">
                  <div className="profile-info">
                    <h4>{user.displayName || "Pollify User"}</h4>
                    <p>{user.email || "Guest User"}</p>
                  </div>

                  <hr />

                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          type="button"
          onClick={toggleMenu}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
