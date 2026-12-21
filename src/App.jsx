// app.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { auth, db } from "./firebase/firebase";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import Home from "./pages/Home/Home";
import Explore from "./pages/Explore/Explore";
import CreatePoll from "./pages/CreatePoll/CreatePoll";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import NotFound from "./pages/NotFound/NotFound";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute/ProtextedRoute";
import PollDetails from "./pages/PollDetails/PollDetail";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import MyPolls from "./pages/MyPolls/MyPolls";

function MainLayout({ children }) {
  return (
    <div className="app-layout">
      <Navbar />
      <div className="app-main">{children}</div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout>
                <Home />
              </MainLayout>
            }
          />

          <Route
            path="/explore"
            element={
              <MainLayout>
                <Explore />
              </MainLayout>
            }
          />

          <Route
            path="/poll/:pollId"
            element={
              <MainLayout>
                <PollDetails />
              </MainLayout>
            }
          />

          <Route
            path="/create-poll"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <CreatePoll />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-polls"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <MyPolls />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/forgot-password"
            element={
              <MainLayout>
                <ForgotPassword />
              </MainLayout>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
