import "./PollList.css";

function PollList() {
  const polls = [
    {
      id: 1,
      category: "Technology",
      question: "Which programming language do you prefer?",
      options: ["JavaScript", "Python", "Java", "TypeScript"],
      votes: 245,
    },
    {
      id: 2,
      category: "Education",
      question: "What is your preferred learning method?",
      options: ["Online Courses", "Books", "Classroom", "YouTube"],
      votes: 180,
    },
    {
      id: 3,
      category: "Sports",
      question: "Which sport do you enjoy the most?",
      options: ["Cricket", "Football", "Basketball", "Tennis"],
      votes: 320,
    },
  ];

  return (
    <section className="poll-list">
      <div className="poll-list-heading">
        <h2>Popular Polls</h2>
        <p>Explore and discover what people are voting for.</p>
      </div>

      <div className="poll-grid">
        {polls.map((poll) => (
          <div className="poll-card" key={poll.id}>
            <span className="poll-category">{poll.category}</span>

            <h3>{poll.question}</h3>

            <div className="poll-options">
              {poll.options.map((option) => (
                <div className="poll-option" key={option}>
                  {option}
                </div>
              ))}
            </div>

            <div className="poll-card-footer">
              <span>🗳️ {poll.votes} Votes</span>
              <button>View Poll</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default PollList;
