import ExploreHeader from "./sections/ExploreHeader/ExploreHeader";
import PollFilters from "./sections/PollFilteres/PollFilters";
import PollList from "./sections/PollList/PollList";
import "./Explore.css";

function Explore() {
  return (
    <main className="explore-page">
      <ExploreHeader />
      <PollFilters />
      <PollList />
    </main>
  );
}

export default Explore;
