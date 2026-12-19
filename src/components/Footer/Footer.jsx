import { Link } from "react-router-dom";
import "./Footer.css";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <h2>🗳️ Pollify</h2>
          <p>
            Your voice matters! Create polls, share opinions, and discover what
            people think.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/explore">Explore Polls</a>
            </li>
            <li>
              <Link to="/create-poll">Create Poll</Link>{" "}
            </li>
          </ul>
        </div>

        {/* Acount */}
        <div className="footer-links">
          <h3>Acount</h3>
          <ul>
            <li>
              <a href="/login">Login</a>
            </li>
            <li>
              <a href="/signup">Sign Up</a>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Pollify. All rights reserved.</p>
          <p>Made with ❤️ for your opinions.</p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
