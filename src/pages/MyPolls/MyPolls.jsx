import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Link } from "react-router-dom";
import "./MyPolls.css";

import { db } from "../../firebase/firebase";
import { useAuth } from "../../context/AuthContext";

function MyPolls() {
  const { user } = useAuth();

  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMyPolls() {
      try {
        setLoading(true);
        setError("");

        const pollsQuery = query(
          collection(db, "polls"),
          where("createdBy", "==", user.uid),
        );

        const snapshot = await getDocs(pollsQuery);

        const userPolls = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        userPolls.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() ?? 0;
          const dateB = b.createdAt?.toMillis?.() ?? 0;

          return dateB - dateA;
        });

        setPolls(userPolls);
      } catch (err) {
        console.error("My Polls fetch error:", err);
        setError("Unable to load your polls. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    if (user?.uid) {
      fetchMyPolls();
    }
  }, [user]);

  function getPollStatus(poll) {
    if (!poll.expiresAt) return "Active";

    const expirationDate = poll.expiresAt.toDate
      ? poll.expiresAt.toDate()
      : new Date(poll.expiresAt);

    return expirationDate > new Date() ? "Active" : "Expired";
  }

  if (loading) {
    return (
      <main className="my-polls-page my-polls-loading-page">
        <div className="my-polls-loader">
          <div className="my-polls-spinner"></div>
          <h2>Loading Your Polls</h2>
          <p>Please wait while we fetch your polls...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return <main className="my-polls-page">{error}</main>;
  }

  return (
    <main className="my-polls-page">
      <div className="my-polls-container">
        <div className="my-polls-header">
          <h1>My Polls</h1>
          <p>Manage and track the polls you have created.</p>
        </div>

        {polls.length === 0 ? (
          <div className="my-polls-empty">
            <h2>No Polls Yet</h2>
            <p>You haven't created any polls yet.</p>
            <Link to="/create-poll">Create Your First Poll</Link>
          </div>
        ) : (
          <div className="my-polls-list">
            {polls.map((poll) => {
              const status = getPollStatus(poll);

              return (
                <article className="my-poll-card" key={poll.id}>
                  <div className="my-poll-info">
                    <span className="my-poll-category">{poll.category}</span>

                    <h2>{poll.question}</h2>

                    <p>
                      Total Votes: <strong>{poll.totalVotes ?? 0}</strong>
                    </p>

                    <span
                      className={`my-poll-status ${
                        status === "Active" ? "active" : "expired"
                      }`}
                    >
                      {status}
                    </span>
                  </div>

                  <Link to={`/poll/${poll.id}`} className="my-poll-view-btn">
                    View Poll
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyPolls;
