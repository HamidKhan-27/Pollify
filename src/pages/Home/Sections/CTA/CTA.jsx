import "./CTA.css";
function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-content">
        <span className="cta-label">Join The Community</span>

        <h2>Ready to Make Your Voice Heard?</h2>
        <p>
          Share your opinions, create polls, and discover what people think.
          Your voice matters!
        </p>

        <div className="cta-buttons">
          <button className="cta-explore-btn">Explore Polls</button>
          <button className="cta-create-btn">Create Your Poll</button>
        </div>
      </div>
    </section>
  );
}
export default CTA;
