import "./ExploreHeader.css";
function ExploreHeader() {
  return (
    <section className="explore-header">
      <div className="explore-header-content">
        <span className="explore-label">Discover & Vote</span>
        <h1>Explore Publick Polls</h1>
        <p>
          Discover what people think, share your opinion, and make your voice
          count!
        </p>
      </div>

      <div className="explore-search">
        <input type="text" placeholder="Search polls by question..." />

        <button>Search</button>
      </div>
    </section>
  );
}
export default ExploreHeader;
