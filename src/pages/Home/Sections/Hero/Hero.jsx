import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <span className="hero-tag">Welcome To Pollify</span>
          <h1>
            Your Opinion Matters. <span>Make It Count!</span>
          </h1>
          <p>
            Create polls, share your opinions, and discover what people think.
            Your voice can make a difference.
          </p>

          <div className="hero-buttons">
            <Link to="/explore" className="hero-explore-btn">
              Explore Polls
            </Link>

            <Link to="/create-poll" className="hero-create-btn">
              Create a Poll
            </Link>
          </div>
        </div>

        {/* Right Content */}
        <div className="hero-visual">
          <div className="hero-card">
            <span className="hero-card-tag">Featured Poll</span>
            <h3>Which technology are you most excited about?</h3>

            <div className="poll-option">Artificial Intelligence</div>
            <div className="poll-option">Web Development</div>
            <div className="poll-option">Cybersecurity</div>
            <div className="poll-option">Blockchain</div>

            <p className="hero-card-footer">🗳️ Your vote matters!</p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;
