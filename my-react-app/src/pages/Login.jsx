import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed. Try again.");
        return;
      }

      // Check the account type
      if (data.account_type === "mentor") {

        // Prevent unapproved mentors from accessing the dashboard
        if (!data.mentor_approved) {
          setError("Your mentor account is awaiting approval. Please contact the administrator.");

          return;
        }

        localStorage.setItem("account_type", "mentor");

        localStorage.setItem("access", data.tokens.access);
        localStorage.setItem("refresh", data.tokens.refresh);

        navigate("/mentor-dashboard", { replace: true });

      } else {

        localStorage.setItem("account_type", "user");

        localStorage.setItem("access", data.tokens.access);
        localStorage.setItem("refresh", data.tokens.refresh);

        const destination = location.state?.from?.pathname || "/dashboard";

        navigate(destination, { replace: true });
      }  

    } catch (err) {
      setError("Could not connect to server. Is Django running?");
    }
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <p className="eyebrow">Welcome back</p>

        <h1>Log in to HerPath</h1>

        <p className="login-intro">
          Sign in to continue exploring your opportunities.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>

          <input
            id="login-email"
            name="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="login-password">Password</label>

          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide password" : "Show password"}
          </button>

          <div className="login-links">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit">Log in</button>
        </form>

        <p className="login-signup">
          Don’t have an account?{""}
          <Link 
          to="/signup"
          state={{ from: location.state?.from }}>
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Login;