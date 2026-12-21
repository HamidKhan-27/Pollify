import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span>🗳️</span>
            <h2>Pollify</h2>
          </Link>

          <p>
            Your voice matters! Create polls, share opinions, and discover what
            people think. Make your opinion count with Pollify.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/explore">Explore Polls</Link>
            </li>
            <li>
              <Link to="/create-poll">Create Poll</Link>
            </li>
          </ul>
        </div>

        {/* Account Links */}
        <div className="footer-links">
          <h3>Account</h3>
          <ul>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/signup">Sign Up</Link>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="footer-links">
          <h3>Follow Us</h3>
          <ul>
            <li>
              <a
                href="https://github.com/HamidKhan-27"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/hamid-khan-9a544540a"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Pollify. All rights reserved.</p>
          <p>Made with ❤️ for your opinions.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
