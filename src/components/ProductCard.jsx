import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({
  product,
}) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useCart();

  const saved = isWishlisted(product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
          />
        </Link>

        {product.oldPrice && (
          <span className="sale-tag">
            SALE
          </span>
        )}

        <button
          className={`wishlist-btn ${
            saved ? "active" : ""
          }`}
          onClick={() =>
            toggleWishlist(product)
          }
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        <div className="product-rating">
          <span>★★★★★</span>
          <small>
            {product.rating} ({product.reviews})
          </small>
        </div>

        <div className="product-bottom">
          <div className="prices">
            <strong>${product.price}</strong>

            {product.oldPrice && (
              <del>${product.oldPrice}</del>
            )}
          </div>

          <button
            className="add-cart-small"
            onClick={() =>
              addToCart(product, 1)
            }
          >
            Add +
          </button>
        </div>
      </div>
    </article>
  );
}