import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { useAuth } from "../../context/AuthContext";
import CreatePollHeader from "./sections/CreatePollHeader/CreatePollHeader";
import PollForm from "./sections/PollForm/PollForm";
import PollSettings from "./sections/PollSettings/PollSettings";
import "./CreatePoll.css";

function CreatePoll() {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [expirationDate, setExpirationDate] = useState("");

  async function handlePublish() {
    if (!question.trim()) {
      alert("Please enter your poll question.");
      return;
    }

    if (!category) {
      alert("Please select a poll category.");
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

    if (!user || user.isAnonymous) {
      alert("Please Login with a registered account.");
      return;
    }

    try {
      setSaving(true);

      const pollData = {
        question: question.trim(),
        category,
        options: options.map((option) => option.trim()),
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        expiresAt: expirationDate
          ? new Date(`${expirationDate}T23:59:59`)
          : null,
        totalVotes: 0,
        voteCounts: Array.from({ length: options.length }, () => 0),
      };
      await addDoc(collection(db, "polls"), pollData);

      alert("Poll published successfully!");

      setQuestion("");
      setCategory("");
      setOptions(["", ""]);
      setExpirationDate("");
    } catch (error) {
      console.error("Poll creation error :", error);
      alert("Unable to publish poll. Please try again.");
    } finally {
      setSaving(false);
    }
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
          disabled={saving}
        >
          {saving ? "Publishing..." : "Publish Poll"}
        </button>
      </div>
    </main>
  );
}

export default CreatePoll;
