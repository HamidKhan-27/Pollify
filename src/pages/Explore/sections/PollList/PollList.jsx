import { Link } from "react-router-dom";
import "./PollList.css";

function PollList({ polls = [] }) {
  function formatDate(timestamp) {
    if (!timestamp?.toDate) {
      return "Date unavailable";
    }

    return timestamp.toDate().toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function getPollStatus(expiresAt) {
    if (!expiresAt) {
      return "Active";
    }

    return expiresAt.toDate() < new Date() ? "Expired" : "Active";
  }

  return (
    <section className="poll-list">
      <div className="poll-list-heading">
        <h2>Popular Polls</h2>
        <p>Explore and discover what people are voting for.</p>
      </div>

      <div className="poll-grid">
        {polls.length === 0 ? (
          <p>No polls available yet.</p>
        ) : (
          polls.map((poll) => {
            const status = getPollStatus(poll.expiresAt);

            return (
              <div className="poll-card" key={poll.id}>
                <div className="poll-card-top">
                  <span className="poll-category">{poll.category}</span>

                  <span
                    className={`poll-status ${
                      status === "Expired" ? "status-expired" : "status-active"
                    }`}
                  >
                    {status}
                  </span>
                </div>

                <h3>{poll.question}</h3>

                <div className="poll-options">
                  {poll.options.map((option, index) => (
                    <div className="poll-option" key={index}>
                      {option}
                    </div>
                  ))}
                </div>

                <div className="poll-metadata">
                  <span>🗳️ {poll.totalVotes ?? 0} Votes</span>

                  <span>📅 {formatDate(poll.createdAt)}</span>
                </div>

                <div className="poll-card-footer">
                  <Link to={`/poll/${poll.id}`} className="view-poll-btn">
                    View Poll
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

export default PollList;
