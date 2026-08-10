import {
  Link,
  useNavigate,
} from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("Shopsphere-user") ||
      "null"
  );

  const logout = () => {
    localStorage.removeItem("Shopsphere-user");
    navigate("/");
  };

  if (!user) {
    return (
      <section className="page-section">
        <div className="container empty-state">
          <h1>
            You're not signed in
          </h1>

          <p>
            Sign in to access your profile.
          </p>

          <Link
            to="/login"
            className="btn btn-primary"
          >
            Sign in
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container profile-layout">
        <aside className="profile-sidebar">
          <div className="profile-avatar">
            {user.name
              ?.charAt(0)
              .toUpperCase()}
          </div>

          <h2>{user.name}</h2>

          <p>{user.email}</p>

          <nav>
            <Link to="/profile">
              Profile
            </Link>

            <Link to="/orders">
              Orders
            </Link>

            <Link to="/wishlist">
              Wishlist
            </Link>

            <button onClick={logout}>
              Sign out
            </button>
          </nav>
        </aside>

        <div className="profile-content">
          <span className="eyebrow">
            MY ACCOUNT
          </span>

          <h1>Profile</h1>

          <div className="profile-card">
            <div>
              <span>Name</span>
              <strong>{user.name}</strong>
            </div>

            <div>
              <span>Email</span>
              <strong>{user.email}</strong>
            </div>
          </div>

          <Link
            to="/orders"
            className="btn btn-primary"
          >
            View my orders →
          </Link>
        </div>
      </div>
    </section>
  );
}