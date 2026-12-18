import Hero from "./sections/Hero/Hero";
import FeaturedPolls from "./Sections/FeaturedPolls/FeaturedPolls";
import HowItWorks from "./Sections/HowItWorks/HowItWorks";
import "./Home.css";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedPolls />
      <HowItWorks />
    </>
  );
}

export default Home;
