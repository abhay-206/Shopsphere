import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { cartCount, wishlist } = useCart();
  const { darkMode, toggleTheme } = useTheme();

  const closeMenu = () => {
    setMobileOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    window.location.href = `/shop?search=${encodeURIComponent(
      search
    )}`;
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          ☰
        </button>

        <Link to="/" className="brand">
          Shopsphere<span>.</span>  
        </Link>

        <nav
          className={`nav-links ${
            mobileOpen ? "mobile-open" : ""
          }`}
        >
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/shop" onClick={closeMenu}>
            Shop
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>

        <div className="nav-actions">
          {searchOpen && (
            <form
              className="nav-search"
              onSubmit={handleSearch}
            >
              <input
                autoFocus
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search..."
              />
            </form>
          )}

          <button
            className="icon-btn"
            onClick={() =>
              setSearchOpen(!searchOpen)
            }
          >
            🔍
          </button>

          <button
            className="icon-btn"
            onClick={toggleTheme}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <Link
            className="icon-btn nav-desktop"
            to="/wishlist"
          >
            ♡
            {wishlist.length > 0 && (
              <span className="badge">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            className="icon-btn"
            to="/cart"
          >
            🛒
            {cartCount > 0 && (
              <span className="badge">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            className="account-btn"
            to="/profile"
          >
            👤
          </Link>
        </div>
      </div>
    </header>
  );
}