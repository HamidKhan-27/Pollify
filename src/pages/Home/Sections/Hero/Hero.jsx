import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { db } from "../../../../firebase/firebase";
import "./Hero.css";

function Hero() {
  const [featuredPoll, setFeaturedPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchFeaturedPoll = async () => {
      try {
        const pollsQuery = query(
          collection(db, "polls"),
          where("isFeatured", "==", true),
          limit(1),
        );

        const snapshot = await getDocs(pollsQuery);

        if (!snapshot.empty) {
          const pollDoc = snapshot.docs[0];

          setFeaturedPoll({
            id: pollDoc.id,
            ...pollDoc.data(),
          });
        }
      } catch (err) {
        console.error("Featured poll fetch error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedPoll();
  }, []);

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

            {loading ? (
              <div className="hero-poll-state">Loading featured poll...</div>
            ) : error ? (
              <div className="hero-poll-state">
                Unable to load featured poll. Please try again later.
              </div>
            ) : featuredPoll ? (
              <>
                <span className="hero-poll-category">
                  {featuredPoll.category}
                </span>

                <h3>{featuredPoll.question}</h3>

                <div className="hero-poll-options">
                  {featuredPoll.options?.map((option, index) => (
                    <div className="poll-option" key={index}>
                      <span className="poll-option-number">{index + 1}</span>
                      <span>{option}</span>
                    </div>
                  ))}
                </div>

                <Link to={`/poll/${featuredPoll.id}`} className="hero-vote-btn">
                  Vote Now
                </Link>

                <p className="hero-card-footer">Your opinion matters!</p>
              </>
            ) : (
              <div className="hero-poll-state">
                No featured poll available right now.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
