import { Link } from "react-router-dom";
import "./CTA.css";
function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-content">
        <span className="cta-label">Join The Community</span>

        <h2>Ready to Make Your Voice Heard?</h2>
        <p>
          Share your opinions, create polls, and discover what people think.
          Your voice matters!
        </p>

        <div className="cta-buttons">
          <Link to="/explore" className="cta-explore-btn">
            Explore Polls
          </Link>

          <Link to="/create-poll" className="cta-create-btn">
            Create Your Poll
          </Link>
        </div>
      </div>
    </section>
  );
}
export default CTA;
