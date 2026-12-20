import "./PollSkeleton.css";

function PollSkeleton() {
  return (
    <div className="poll-grid">
      {[1, 2, 3].map((item) => (
        <div className="poll-skeleton-card" key={item}>
          <div className="skeleton skeleton-category"></div>

          <div className="skeleton skeleton-question"></div>
          <div className="skeleton skeleton-question short"></div>

          <div className="skeleton skeleton-option"></div>
          <div className="skeleton skeleton-option"></div>
          <div className="skeleton skeleton-option"></div>

          <div className="skeleton-footer">
            <div className="skeleton skeleton-votes"></div>
            <div className="skeleton skeleton-button"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PollSkeleton;
