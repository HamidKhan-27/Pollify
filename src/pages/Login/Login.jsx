import LoginForm from "./sections/LoginForm/LoginForm";
import "./Login.css";

function Login() {
  return (
    <main className="login-page">
      <div className="login-brand">
        <h1>🗳️ Pollify</h1>
        <p>Your opinion matters. Make it count!</p>
      </div>
      <LoginForm />
    </main>
  );
}
export default Login;
