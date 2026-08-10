import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export default function Wishlist() {
  const { wishlist } = useCart();

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">
            SAVED ITEMS
          </span>

          <h1>Your wishlist</h1>

          <p>
            Products you want to keep an eye on.
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="empty-state">
            <div>♡</div>

            <h2>
              Your wishlist is empty
            </h2>

            <p>
              Save products you love and find
              them here later.
            </p>

            <Link
              to="/shop"
              className="btn btn-primary"
            >
              Explore products
            </Link>
          </div>
        ) : (
          <div className="product-grid">
            {wishlist.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}