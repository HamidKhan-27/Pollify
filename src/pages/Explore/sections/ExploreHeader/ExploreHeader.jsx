import "./ExploreHeader.css";

function ExploreHeader({ searchTerm, onSearchChange }) {
  function handleSearch(event) {
    event.preventDefault();
  }

  return (
    <section className="explore-header">
      <div className="explore-header-content">
        <span className="explore-label">Discover & Vote</span>
        <h1>Explore Public Polls</h1>
        <p>
          Discover what people think, share your opinion, and make your voice
          count!
        </p>
      </div>

      <form className="explore-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search polls by question..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </section>
  );
}
export default ExploreHeader;
