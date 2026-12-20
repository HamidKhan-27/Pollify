import { SearchX } from "lucide-react";
import "./EmptyPollState.css";

function EmptyPollState({ searchTerm, selectedCategory, onClearFilters }) {
  return (
    <section className="empty-poll-state">
      <div className="empty-poll-icon">
        <SearchX size={38} strokeWidth={1.7} />
      </div>

      <h2>No Polls Found</h2>

      <p>
        We couldn't find any polls matching your
        {searchTerm && " search"}
        {searchTerm && selectedCategory !== "All" && " and"}
        {selectedCategory !== "All" && " selected category"}. Try changing your
        search or filters.
      </p>

      <button type="button" onClick={onClearFilters}>
        Clear Filters
      </button>
    </section>
  );
}

export default EmptyPollState;
