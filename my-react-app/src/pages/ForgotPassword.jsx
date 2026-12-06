import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Password reset will be connected to Django later.");
  }

  return (
    <section className="forgot-page">
      <div className="forgot-card">
        <p className="eyebrow">Account recovery</p>
        <h1>Forgot your password?</h1>
        <p className="forgot-intro">
          Enter the email address linked to your account. A link will be sent to reset your password.
        </p>

        <form className="forgot-form" onSubmit={handleSubmit}>
          <label htmlFor="forgot-email">Email address</label>
          <input
            id="forgot-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />

          <button type="submit">Request password reset</button>
        </form>

        <p className="forgot-back">
          Remembered your password? <Link to="/login">Log in</Link>
        </p>
      </div>
    </section>
  );
}

export default ForgotPassword;