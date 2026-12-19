import "./PollFilters.css";

function PollFilters() {
  const categories = [
    "All",
    "Technology",
    "Education",
    "Sports",
    "Entertainment",
    "General",
  ];

  return (
    <section className="poll-filters">
      <div className="filter-heading">
        <h2>Browse Categories</h2>
        <p>Find polls based on your interests.</p>
      </div>

      <div className="filter-buttons">
        {categories.map((category) => (
          <button
            key={category}
            className={category === "All" ? "filter-active" : ""}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}
export default PollFilters;
