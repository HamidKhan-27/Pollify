import { Link } from "react-router-dom";
import "./PollList.css";

function PollList({ polls = [] }) {
  return (
    <section className="poll-list">
      <div className="poll-list-heading">
        <h2>Popular Polls</h2>
        <p>Explore and discover what people are voting for.</p>
      </div>

      <div className="poll-grid">
        {polls.length === 0 ? (
          <P>No polls availible yet.</P>
        ) : (
          polls.map((poll) => (
            <div className="poll-card" key={poll.id}>
              <span className="poll-category">{poll.category}</span>

              <h3>{poll.question}</h3>
              <div className="poll-options">
                {poll.options.map((option, index) => (
                  <div className="poll-option" key={index}>
                    {option}
                  </div>
                ))}
              </div>

              <div className="poll-card-footer">
                <span>🗳️ {poll.totalVotes ?? 0} </span>
                <Link to={`/poll/${poll.id}`} className="view-poll-btn">
                  View Poll
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
export default PollList;
