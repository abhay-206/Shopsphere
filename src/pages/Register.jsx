import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "Shopsphere-user",
      JSON.stringify({
        name,
        email,
      })
    );

    navigate("/profile");
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <span className="eyebrow">
          JOIN Shopsphere
        </span>

        <h1>Create account</h1>

        <p>
          Create your account and start
          shopping.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            required
            placeholder="Full name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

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
            minLength="6"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <label className="terms-check">
            <input required type="checkbox" />
            I agree to the terms and privacy
            policy.
          </label>

          <button
            className="btn btn-primary full"
            type="submit"
          >
            Create account
          </button>
        </form>

        <p className="auth-bottom">
          Already have an account?{" "}
          <Link to="/login">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}