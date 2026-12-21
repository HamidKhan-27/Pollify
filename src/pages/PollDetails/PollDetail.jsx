import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
  onSnapshot,
} from "firebase/firestore";

import { QRCodeSVG } from "qrcode.react";

import { useAuth } from "../../context/AuthContext";
import { db } from "../../firebase/firebase";

import "./PollDetail.css";

function PollDetails() {
  const { user, loading: authLoading } = useAuth();
  const { pollId } = useParams();
  const navigate = useNavigate();

  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [voteStatusLoading, setVoteStatusLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedOption, setSelectedOption] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [voteError, setVoteError] = useState("");
  const [hasVoted, setHasVoted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Sharing states
  const [showQrCode, setShowQrCode] = useState(false);
  const [shareMessage, setShareMessage] = useState("");

  const pollUrl = window.location.href;

  const shouldShowResults = hasVoted || showResults;

  const totalVotes = poll?.totalVotes ?? 0;
  const voteCounts = poll?.voteCounts ?? [];

  const getVotePercentage = (count) => {
    if (totalVotes === 0) return 0;

    return Math.round((count / totalVotes) * 100);
  };

  // Listen to real-time poll updates
  useEffect(() => {
    if (!pollId) return;

    setLoading(true);
    setError("");

    const pollRef = doc(db, "polls", pollId);

    const unsubscribe = onSnapshot(
      pollRef,
      (pollSnapshot) => {
        if (pollSnapshot.exists()) {
          setPoll({
            id: pollSnapshot.id,
            ...pollSnapshot.data(),
          });

          setError("");
        } else {
          setPoll(null);
          setError("Poll not found.");
        }

        setLoading(false);
      },
      (err) => {
        console.error("Error listening to poll:", err);
        setError("Unable to load poll.");
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [pollId]);

  // Check whether current user has already voted
  useEffect(() => {
    if (authLoading) return;

    if (!user || !pollId) {
      setHasVoted(false);
      setVoteStatusLoading(false);
      return;
    }

    let isActive = true;

    async function checkVote() {
      try {
        setVoteStatusLoading(true);

        const voteRef = doc(db, "polls", pollId, "votes", user.uid);

        const voteSnapshot = await getDoc(voteRef);

        if (isActive) {
          setHasVoted(voteSnapshot.exists());
        }
      } catch (err) {
        console.error("Error checking vote:", err);

        if (isActive) {
          setVoteError("Unable to check your voting status.");
        }
      } finally {
        if (isActive) {
          setVoteStatusLoading(false);
        }
      }
    }

    checkVote();

    return () => {
      isActive = false;
    };
  }, [pollId, user, authLoading]);

  // Copy poll link
  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(pollUrl);
      setShareMessage("Poll link copied successfully!");
    } catch (err) {
      console.error("Copy link error:", err);
      setShareMessage("Unable to copy link. Please copy the URL manually.");
    }
  }

  // Native mobile and browser sharing
  async function handleSharePoll() {
    const shareData = {
      title: poll.question,
      text: "Check out this poll on Pollify and share your opinion!",
      url: pollUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await handleCopyLink();
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Poll sharing error:", err);
        setShareMessage("Unable to share this poll.");
      }
    }
  }

  // Submit vote
  async function handleSubmitVote() {
    if (!user || selectedOption === null || submitting || hasVoted) {
      return;
    }

    try {
      setSubmitting(true);
      setVoteError("");

      const pollRef = doc(db, "polls", pollId);
      const voteRef = doc(db, "polls", pollId, "votes", user.uid);

      await runTransaction(db, async (transaction) => {
        const pollSnapshot = await transaction.get(pollRef);
        const voteSnapshot = await transaction.get(voteRef);

        if (!pollSnapshot.exists()) {
          throw new Error("Poll not found.");
        }

        if (voteSnapshot.exists()) {
          throw new Error("You have already voted.");
        }

        const pollData = pollSnapshot.data();

        // Validate selected option
        if (
          !Array.isArray(pollData.options) ||
          selectedOption < 0 ||
          selectedOption >= pollData.options.length
        ) {
          throw new Error("Invalid voting option.");
        }

        // Check poll expiration
        if (pollData.expiresAt && pollData.expiresAt.toDate() <= new Date()) {
          throw new Error("This poll has expired.");
        }

        // Save vote
        transaction.set(voteRef, {
          optionIndex: selectedOption,
          createdAt: serverTimestamp(),
        });

        // Update option-wise vote counts
        const updatedVoteCounts = [...(pollData.voteCounts ?? [])];

        updatedVoteCounts[selectedOption] =
          (updatedVoteCounts[selectedOption] ?? 0) + 1;

        // Update poll totals
        transaction.update(pollRef, {
          totalVotes: (pollData.totalVotes ?? 0) + 1,
          voteCounts: updatedVoteCounts,
        });
      });

      setHasVoted(true);
    } catch (err) {
      console.error("Vote submission error:", err);

      if (err.message === "You have already voted.") {
        setHasVoted(true);
        setVoteError(err.message);
      } else {
        setVoteError(
          err.code === "permission-denied"
            ? "Your vote could not be accepted. Please check the poll status."
            : err.message || "Unable to submit your vote.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loading || authLoading || voteStatusLoading) {
    return (
      <main className="poll-details-page">
        <div className="poll-details-container poll-details-state">
          <p>Loading poll...</p>
        </div>
      </main>
    );
  }

  if (error || !poll) {
    return (
      <main className="poll-details-page">
        <div className="poll-details-container poll-details-state">
          <p>{error || "Poll not found."}</p>
          <button
            type="button"
            className="submit-vote-btn"
            onClick={() => navigate("/explore")}
          >
            Back to Explore
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="poll-details-page">
      <div className="poll-details-container">
        {/* Poll Header */}
        <div className="poll-details-header">
          <span className="poll-details-category">{poll.category}</span>

          <h1>{poll.question}</h1>

          <p className="poll-details-description">
            Select an option to participate in this poll.
          </p>
        </div>

        {/* Poll Sharing */}
        <div className="poll-sharing-section">
          <h3>Share This Poll</h3>

          <div className="poll-sharing-actions">
            <button
              type="button"
              className="poll-share-btn"
              onClick={handleCopyLink}
            >
              Copy Poll Link
            </button>

            <button
              type="button"
              className="poll-share-btn"
              onClick={handleSharePoll}
            >
              Share Poll
            </button>

            <button
              type="button"
              className="poll-share-btn"
              onClick={() => {
                setShowQrCode((previous) => !previous);
                setShareMessage("");
              }}
            >
              {showQrCode ? "Hide QR Code" : "Generate QR Code"}
            </button>
          </div>

          {shareMessage && <p className="poll-share-message">{shareMessage}</p>}

          {showQrCode && (
            <div className="poll-qr-container">
              <QRCodeSVG value={pollUrl} size={180} level="H" includeMargin />

              <p>Scan this QR code to open the poll.</p>
            </div>
          )}
        </div>

        {/* Poll Content */}
        <div className="poll-details-content">
          {shouldShowResults ? (
            <div className="poll-results-container">
              <div className="results-header">
                <h3>Poll Results</h3>

                {hasVoted ? (
                  <p className="already-voted-message">
                    ✓ You have already voted in this poll. Here are the latest
                    results.
                  </p>
                ) : (
                  <p>See what people think about this question.</p>
                )}
              </div>

              <div className="poll-details-options">
                {poll.options.map((option, index) => {
                  const count = voteCounts[index] ?? 0;
                  const percentage = getVotePercentage(count);

                  return (
                    <div className="result-option" key={index}>
                      <div className="result-option-info">
                        <span>{option}</span>
                        <strong>{percentage}%</strong>
                      </div>

                      <div className="result-progress">
                        <div
                          className="result-progress-fill"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <p className="result-vote-count">
                        {count} {count === 1 ? "Vote" : "Votes"}
                      </p>
                    </div>
                  );
                })}
              </div>

              {hasVoted && (
                <p className="vote-success">
                  Your vote has been submitted successfully!
                </p>
              )}

              <button
                type="button"
                className="submit-vote-btn"
                onClick={() => navigate(-1)}
              >
                Back to Explore
              </button>
            </div>
          ) : (
            <>
              <h3>Poll Options</h3>

              <div className="poll-details-options">
                {poll.options.map((option, index) => (
                  <button
                    type="button"
                    className={`poll-details-option ${
                      selectedOption === index ? "option-selected" : ""
                    }`}
                    key={index}
                    onClick={() => setSelectedOption(index)}
                  >
                    <span>{option}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="submit-vote-btn"
                disabled={selectedOption === null || submitting || hasVoted}
                onClick={handleSubmitVote}
              >
                {submitting ? "Submitting Vote..." : "Submit Vote"}
              </button>

              {voteError && <p className="vote-error">{voteError}</p>}

              <button
                type="button"
                className="view-results-btn"
                onClick={() => setShowResults(true)}
              >
                View Results
              </button>
            </>
          )}

          <div className="poll-details-footer">
            <span>🗳️ {totalVotes} Votes</span>
          </div>
        </div>
      </div>
    </main>
  );
}

export default PollDetails;
