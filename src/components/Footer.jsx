import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand footer-logo">
            Shopsphere<span>.</span>
          </Link>

          <p>
            Modern products for better everyday
            living.
          </p>

          <div className="socials">
            <a href="#instagram">Instagram</a>
            <a href="#facebook">Facebook</a>
            <a href="#twitter">Twitter</a>
          </div>
        </div>

        <div>
          <h4>Shop</h4>
          <Link to="/shop">All Products</Link>
          <Link to="/shop?category=Fashion">
            Fashion
          </Link>
          <Link to="/shop?category=Shoes">
            Shoes
          </Link>
          <Link to="/shop?category=Electronics">
            Electronics
          </Link>
        </div>

        <div>
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/orders">Orders</Link>
        </div>

        <div>
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © 2026 Shopsphere. All rights reserved.
        </span>

        <span>
          Built with React
        </span>
      </div>
    </footer>
  );
}