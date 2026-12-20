import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebase";

import ExploreHeader from "./sections/ExploreHeader/ExploreHeader";
import PollFilters from "./sections/PollFilteres/PollFilters";
import PollList from "./sections/PollList/PollList";
import PollSkeleton from "./sections/PollList/PollSkeleton";
import "./Explore.css";

function Explore() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <main className="explore-page">
      <ExploreHeader />
      <PollFilters />
      {loading && <PollSkeleton />}
      {error && <P>{Error}</P>}
      {!loading && !error && <PollList polls={polls} />}
    </main>
  );
}

export default Explore;
