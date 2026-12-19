import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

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
    setMenuOpen(!menuOpen);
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
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/explore" onClick={() => setMenuOpen(false)}>
            Explore Polls
          </Link>
          <Link to="/create-poll" onClick={() => setMenuOpen(false)}>
            Create Poll
          </Link>
        </nav>

        {/* Authentication Section */}
        <div className={`navbar-auth ${menuOpen ? "active" : ""}`}>
          {!user ? (
            <>
              <Link
                to="/login"
                className="login-btn"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="signup-btn"
                onClick={() => setMenuOpen(false)}
              >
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
        <button className="menu-toggle" onClick={toggleMenu}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
export default Navbar;
