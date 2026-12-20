import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";

import { db } from "../../firebase/firebase";
import "./PollDetail.css";

function PollDetails() {
  const { pollId } = useParams();
  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPoll() {
      try {
        setLoading(true);
        setError("");

        const pollRef = doc(db, "polls", pollId);
        const pollSnapshot = await getDoc(pollRef);

        if (pollSnapshot.exists()) {
          setPoll({
            id: pollSnapshot.id,
            ...pollSnapshot.data(),
          });
        } else {
          setError("Poll not found.");
        }
      } catch (err) {
        console.error("Error fetching poll:", err);
        setError("Unable to load poll.");
      } finally {
        setLoading(false);
      }
    }
    fetchPoll();
  }, [pollId]);

  if (loading) {
    return (
      <main className="poll-details-page">
        <div className="poll-details-container poll-details-state">
          <p>Loading poll...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="poll-details-page">
        <div className="poll-details-container poll-details-state">
          <p>{error}</p>
        </div>
      </main>
    );
  }

  // return (
  //   <main className="poll-details-page">
  //     <h1>{poll.question}</h1>
  //     <p>Category: {poll.category}</p>
  //     <h3>Options</h3>
  //     {poll.options.map((option, index) => (
  //       <p key={index}>{option}</p>
  //     ))}
  //     <p>Total Votes: {poll.totalVotes ?? 0}</p>
  //   </main>
  // );

  return (
    <main className="poll-details-page">
      <div className="poll-details-container">
        <div className="poll-details-header">
          <span className="poll-details-category">{poll.category}</span>

          <h1>{poll.question}</h1>

          <p className="poll-details-description">
            Select an option to participate in this poll.
          </p>
        </div>

        <div className="poll-details-content">
          <h3>Poll Options</h3>

          <div className="poll-details-options">
            {poll.options.map((option, index) => (
              <div className="poll-details-option" key={index}>
                <span>{option}</span>
              </div>
            ))}
          </div>

          <div className="poll-details-footer">
            <span>🗳️ {poll.totalVotes ?? 0} Votes</span>
          </div>
        </div>
      </div>
    </main>
  );
}
export default PollDetails;
