import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";

import { db } from "../../../../firebase/firebase";
import "./FeaturedPolls.css";

function FeaturedPolls() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPopularPolls = async () => {
      try {
        const pollsQuery = query(
          collection(db, "polls"),
          orderBy("totalVotes", "desc"),
          limit(3),
        );

        const snapshot = await getDocs(pollsQuery);

        const popularPolls = snapshot.docs.map((pollDoc) => ({
          id: pollDoc.id,
          ...pollDoc.data(),
        }));

        setPolls(popularPolls);
      } catch (err) {
        console.error("Popular polls fetch error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularPolls();
  }, []);

  return (
    <section className="featured-polls">
      <div className="featured-container">
        <div className="featured-heading">
          <span>Community Favorites</span>
          <h2>Popular Polls</h2>
          <p>Explore what people are talking about.</p>
        </div>

        {loading ? (
          <div className="featured-polls-state">Loading popular polls...</div>
        ) : error ? (
          <div className="featured-polls-state">
            Unable to load popular polls.
          </div>
        ) : polls.length === 0 ? (
          <div className="featured-polls-state">
            No popular polls available yet.
          </div>
        ) : (
          <div className="polls-grid">
            {polls.map((poll) => (
              <div className="poll-card" key={poll.id}>
                <span className="poll-category">{poll.category}</span>

                <h3>{poll.question}</h3>

                <p className="poll-votes">🗳️ {poll.totalVotes || 0} Votes</p>

                <Link to={`/poll/${poll.id}`} className="view-poll-btn">
                  View Poll
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedPolls;
