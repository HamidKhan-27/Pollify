import "./PollSettings.css";

function PollSettings({ expirationDate, setExpirationDate }) {
  return (
    <section className="poll-settings-section">
      <div className="poll-settings-container">
        <h2>Poll Settings</h2>
        <p>Customize your poll preferences.</p>

        <div className="settings-form-group">
          <label htmlFor="expiration">Expiration Date (Optional)</label>

          <input
            type="date"
            id="expiration"
            value={expirationDate}
            onChange={(e) => setExpirationDate(e.target.value)}
          />

          <span className="settings-hint">
            Leave empty if your poll should never expire.
          </span>
        </div>
      </div>
    </section>
  );
}

export default PollSettings;
