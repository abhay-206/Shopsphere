import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "Shopsphere-user",
      JSON.stringify({
        email,
        name: email.split("@")[0],
      })
    );

    navigate("/profile");
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <span className="eyebrow">
          WELCOME BACK
        </span>

        <h1>Sign in</h1>

        <p>
          Sign in to manage your account and
          orders.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            required
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            required
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <div className="form-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot">
              Forgot password?
            </a>
          </div>

          <button
            className="btn btn-primary full"
            type="submit"
          >
            Sign in
          </button>
        </form>

        <div className="auth-divider">
          OR
        </div>

        <button className="social-login">
          Continue with Google
        </button>

        <p className="auth-bottom">
          Don't have an account?{" "}
          <Link to="/register">
            Create one
          </Link>
        </p>
      </div>
    </section>
  );
}