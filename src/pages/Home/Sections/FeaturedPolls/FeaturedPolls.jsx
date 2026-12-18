import "./FeaturedPolls.css";
function FeaturedPolls() {
  const polls = [
    {
      id: 1,
      category: "Technology",
      question: "Which programing language do you prefer?",
      votes: 125,
    },
    {
      id: 2,
      category: "Education",
      question: "Which learning method works best for you?",
      votes: 89,
    },
    {
      id: 3,
      category: "Lifestyle",
      question: "What is your favorite way to spend free time?",
      votes: 210,
    },
  ];

  return (
    <section className="featured-polls">
      <div className="featured-container">
        <div className="featured-heading">
          <span>Comunity Favorties</span>
          <h2>Popular Polls</h2>
          <p>Explore what people are talking about.</p>
        </div>

        <div className="polls-grid">
          {polls.map((poll) => (
            <div className="poll-card" key={poll.id}>
              <span className="poll-category">{poll.category}</span>
              <h3>{poll.question}</h3>
              <p className="poll-votes">🗳️ {poll.votes} Votes</p>
              <button className="view-poll-btn">View Poll</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default FeaturedPolls;
