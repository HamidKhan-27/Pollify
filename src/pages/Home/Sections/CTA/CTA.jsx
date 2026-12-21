import { Link } from "react-router-dom";
import "./CTA.css";

function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-content">
        <span className="cta-label">Be Part of the Community</span>

        <h2>Your Opinion Can Make a Difference.</h2>

        <p>
          Discover trending opinions, share your perspective, and create polls
          that bring people together.
        </p>

        <div className="cta-buttons">
          <Link to="/explore" className="cta-explore-btn">
            Explore Polls
          </Link>

          <Link to="/create-poll" className="cta-create-btn">
            Create a Poll
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CTA;
