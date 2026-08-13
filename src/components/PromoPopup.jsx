import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";
import "./PromoPopup.css";

export default function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const featuredProducts = products.filter(
      (item) => item.featured === true
    );

    if (featuredProducts.length === 0) return;

    const randomProduct =
      featuredProducts[
        Math.floor(Math.random() * featuredProducts.length)
      ];

    setProduct(randomProduct);

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || !product) {
    return null;
  }

  const discount = Math.round(
    ((product.oldPrice - product.price) /
      product.oldPrice) *
      100
  );

  const closePopup = () => {
    setIsOpen(false);
  };

  const shopNow = () => {
    setIsOpen(false);

    navigate(`/product/${product.id}`);
  };

  return (
    <div
      className="promo-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePopup();
        }
      }}
    >
      <div className="promo-modal">

        {/* Close */}
        <button
          className="promo-close"
          onClick={closePopup}
          aria-label="Close popup"
        >
          ×
        </button>

        {/* Offer */}
        <div className="promo-badge">
          🔥 LIMITED TIME OFFER
        </div>

        {/* Product Image */}
        <div className="promo-image-wrapper">
          <img
            src={product.image}
            alt={product.title}
            className="promo-product-image"
          />

          <div className="promo-discount">
            {discount}% OFF
          </div>
        </div>

        {/* Content */}
        <div className="promo-content">

          <p className="promo-small-title">
            SPECIAL OFFER FOR YOU
          </p>

          <h2>{product.title}</h2>

          {/* Rating */}
          <div className="promo-rating">
            <span>★★★★★</span>

            <strong>
              {product.rating}
            </strong>

            <small>
              ({product.reviews} reviews)
            </small>
          </div>

          {/* Description */}
          <p className="promo-description">
            {product.description ||
              "Discover premium quality products at an amazing price."}
          </p>

          {/* Price */}
          <div className="promo-price">
            <span className="new-price">
              ${product.price.toFixed(2)}
            </span>

            <span className="old-price">
              ${product.oldPrice.toFixed(2)}
            </span>
          </div>

          {/* Stock */}
          <div className="promo-stock">
            <span className="stock-dot"></span>

            Only {product.stock} left in stock
          </div>

          {/* Button */}
          <button
            className="promo-shop-button"
            onClick={shopNow}
          >
            Shop Now
            <span>→</span>
          </button>

          <p className="promo-footer">
            ✨ Don't miss this amazing deal!
          </p>

        </div>
      </div>
    </div>
  );
}