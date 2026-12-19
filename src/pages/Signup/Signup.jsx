import SignupForm from "./sections/SignupForm/SignupForm";
import "./Signup.css";

function Signup() {
  return (
    <main className="signup-page">
      <div className="signup-brand">
        <h1>🗳️ Pollify</h1>
        <p>Your opinion matters. Make it count!</p>
      </div>

      <SignupForm />
    </main>
  );
}

export default Signup;
