import { useState } from "react";
import CreatePollHeader from "./sections/CreatePollHeader/CreatePollHeader";
import PollForm from "./sections/PollForm/PollForm";
import PollSettings from "./sections/PollSettings/PollSettings";
import "./CreatePoll.css";

function CreatePoll() {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [expirationDate, setExpirationDate] = useState("");

  function handlePublish() {
    if (!question.trim()) {
      alert("Please enter your poll question.");
      return;
    }

    if (!category) {
      alert("Please select a poll category.");
      return;
    }

    if (options.length < 2) {
      alert("Please add at least 2 options.");
      return;
    }

    if (options.some((option) => !option.trim())) {
      alert("Please fill in all poll options.");
      return;
    }

    if (expirationDate) {
      const selectedDate = new Date(`${expirationDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        alert("Expiration date cannot be in the past.");
        return;
      }
    }
    alert("Poll validation successful!");
  }

  return (
    <main className="create-poll-page">
      <CreatePollHeader />
      <PollForm
        question={question}
        setQuestion={setQuestion}
        category={category}
        setCategory={setCategory}
        options={options}
        setOptions={setOptions}
      />
      <PollSettings
        expirationDate={expirationDate}
        setExpirationDate={setExpirationDate}
      />

      <div className="publish-poll-container">
        <button
          type="button"
          className="publish-poll-btn"
          onClick={handlePublish}
        >
          Publish Poll
        </button>
      </div>
    </main>
  );
}

export default CreatePoll;
