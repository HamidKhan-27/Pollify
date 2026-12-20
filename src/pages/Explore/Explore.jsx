import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebase";

import ExploreHeader from "./sections/ExploreHeader/ExploreHeader";
import PollFilters from "./sections/PollFilteres/PollFilters";
import PollList from "./sections/PollList/PollList";
import PollSkeleton from "./sections/PollList/PollSkeleton";
import EmptyPollState from "./sections/EmptyPollState/EmptyPollState";
import "./Explore.css";

function Explore() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    async function fetchPolls() {
      try {
        setLoading(true);
        setError("");

        const querySnapshot = await getDocs(collection(db, "polls"));
        const pollsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setPolls(pollsData);
        console.log("Fetched polls :", pollsData);
      } catch (err) {
        console.error("Error fetching poll :", err);
        setError("Unable to load polls. please try again.");
      } finally {
        setLoading(false);
      }
    }
    fetchPolls();
  }, []);

  const filteredPolls = polls.filter((poll) => {
    const matchesSearch = poll.question
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || poll.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="explore-page">
      <ExploreHeader searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <PollFilters
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      {loading && <PollSkeleton />}
      {error && <P>{Error}</P>}
      {!loading &&
        !error &&
        (filteredPolls.length > 0 ? (
          <PollList polls={filteredPolls} />
        ) : (
          <EmptyPollState
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
            onClearFilters={() => {
              setSearchTerm("");
              setSelectedCategory("All");
            }}
          />
        ))}
    </main>
  );
}

export default Explore;
