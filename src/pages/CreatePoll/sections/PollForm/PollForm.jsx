import "./PollForm.css";

function PollForm({
  question,
  setQuestion,
  category,
  setCategory,
  options,
  setOptions,
}) {
  function handleAddOption() {
    if (options.length < 6) {
      setOptions([...options, ""]);
    }
  }

  function handleRemoveOption(index) {
    if (options.length > 2) {
      const updatedOptions = options.filter((_, i) => i !== index);
      setOptions(updatedOptions);
    }
  }

  function handleOptionChange(index, value) {
    const updatedOptions = [...options];
    updatedOptions[index] = value;
    setOptions(updatedOptions);
  }
  return (
    <section className="poll-form-section">
      <div className="poll-form-container">
        <h2>Poll Details</h2>
        <p>Enter your question and voting options.</p>

        <div className="form-group">
          <label htmlFor="question">Poll Question</label>
          <input
            type="text"
            id="question"
            placeholder="Enter Your Poll Question?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Poll Category</label>

          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select a category</option>
            <option value="Technology">Technology</option>
            <option value="Education">Education</option>
            <option value="Sports">Sports</option>
            <option value="Entertainment">Entertainment</option>
            <option value="General">General</option>
          </select>
        </div>

        <div className="form-group">
          <label>Poll Options</label>

          {options.map((option, index) => (
            <div className="option-input-group" key={index}>
              <input
                type="text"
                placeholder={`Option ${index + 1}`}
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
              />

              {options.length > 2 && (
                <button
                  type="button"
                  className="remove-option-btn"
                  onClick={() => handleRemoveOption(index)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          {options.length < 6 && (
            <button
              type="button"
              className="add-option-btn"
              onClick={handleAddOption}
            >
              + Add Option
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
export default PollForm;
