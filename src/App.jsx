import { auth, db } from "./firebase/firebase";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
function App() {
  console.log("Firebase Auth:", auth);
  console.log("Firebase Firestore:", db);

  return (
    <>
      <Navbar />
      <Home />
    </>
  );
}

export default App;
