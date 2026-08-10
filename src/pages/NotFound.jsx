import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found">
      <div>
        <span>404</span>

        <h1>
          Page not found.
        </h1>

        <p>
          The page you're looking for doesn't
          exist or has been moved.
        </p>

        <Link
          to="/"
          className="btn btn-primary"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}