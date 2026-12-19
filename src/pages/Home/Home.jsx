import Hero from "./sections/Hero/Hero";
import FeaturedPolls from "./Sections/FeaturedPolls/FeaturedPolls";
import HowItWorks from "./Sections/HowItWorks/HowItWorks";
import CTA from "./sections/CTA/CTA";
import "./Home.css";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedPolls />
      <HowItWorks />
      <CTA />
    </>
  );
}

export default Home;
