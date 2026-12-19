import { auth, db } from "./firebase/firebase";
import Navbar from "./components/Navbar/Navbar";
// import Home from "./pages/Home/Home";
// import Explore from "./pages/Explore/Explore";
import CreatePoll from "./pages/CreatePoll/CreatePoll";
import Footer from "./components/Footer/Footer";

function App() {
  console.log("Firebase Auth:", auth);
  console.log("Firebase Firestore:", db);

  return (
    <>
      <Navbar />
      {/* <Home /> */}
      {/* <Explore /> */}
      <CreatePoll />
      <Footer />
    </>
  );
}

export default App;
