import { useState } from "react";
import {
  Link,
  useParams,
} from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] =
    useState(0);
  const [selectedSize, setSelectedSize] =
    useState(product?.sizes?.[0] || "");
  const [selectedColor, setSelectedColor] =
    useState(product?.colors?.[0] || "");

  const { addToCart, toggleWishlist, isWishlisted } =
    useCart();

  if (!product) {
    return (
      <div className="empty-state page-section">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn btn-primary">
          Back to shop
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(product.id);

  return (
    <section className="page-section">
      <div className="container">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <span>{product.title}</span>
        </div>

        <div className="product-details-grid">
          <div className="product-gallery">
            <div className="main-product-image">
              <img
                src={
                  product.images?.[selectedImage] ||
                  product.image
                }
                alt={product.title}
              />
            </div>

            <div className="thumbnail-list">
              {(
                product.images || [product.image]
              ).map((image, index) => (
                <button
                  key={image}
                  className={
                    selectedImage === index
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setSelectedImage(index)
                  }
                >
                  <img
                    src={image}
                    alt=""
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="product-detail-info">
            <span className="product-category">
              {product.category}
            </span>

            <h1>{product.title}</h1>

            <div className="detail-rating">
              <span>★★★★★</span>

              <span>
                {product.rating} ·{" "}
                {product.reviews} reviews
              </span>
            </div>

            <div className="detail-price">
              <strong>
                ${product.price}
              </strong>

              {product.oldPrice && (
                <del>
                  ${product.oldPrice}
                </del>
              )}
            </div>

            <p className="detail-description">
              {product.description}
            </p>

            {product.sizes?.length > 0 && (
              <div className="option-group">
                <div className="option-heading">
                  <strong>Size</strong>
                  <span>
                    Selected: {selectedSize}
                  </span>
                </div>

                <div className="option-buttons">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={
                        selectedSize === size
                          ? "active"
                          : ""
                      }
                      onClick={() =>
                        setSelectedSize(size)
                      }
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.colors?.length > 0 && (
              <div className="option-group">
                <div className="option-heading">
                  <strong>Color</strong>
                  <span>
                    Selected: {selectedColor}
                  </span>
                </div>

                <div className="option-buttons">
                  {product.colors.map(
                    (color) => (
                      <button
                        key={color}
                        className={
                          selectedColor ===
                          color
                            ? "active"
                            : ""
                        }
                        onClick={() =>
                          setSelectedColor(
                            color
                          )
                        }
                      >
                        {color}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}

            <div className="purchase-row">
              <div className="quantity-control">
                <button
                  onClick={() =>
                    setQuantity(
                      Math.max(1, quantity - 1)
                    )
                  }
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                >
                  +
                </button>
              </div>

              <button
                className="btn btn-primary add-large"
                onClick={() =>
                  addToCart(
                    product,
                    quantity,
                    selectedSize,
                    selectedColor
                  )
                }
              >
                Add to cart
              </button>

              <button
                className={`detail-wishlist ${
                  saved ? "active" : ""
                }`}
                onClick={() =>
                  toggleWishlist(product)
                }
              >
                {saved ? "♥" : "♡"}
              </button>
            </div>

            <div className="product-perks">
              <div>
                <span>🚚</span>
                <div>
                  <strong>Free shipping</strong>
                  <small>
                    Orders over $100
                  </small>
                </div>
              </div>

              <div>
                <span>↩️</span>
                <div>
                  <strong>Easy returns</strong>
                  <small>
                    30 day return policy
                  </small>
                </div>
              </div>

              <div>
                <span>🔒</span>
                <div>
                  <strong>Secure payment</strong>
                  <small>
                    100% secure checkout
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="related-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                YOU MAY ALSO LIKE
              </span>
              <h2>Related products</h2>
            </div>
          </div>

          <div className="product-grid">
            {products
              .filter(
                (item) =>
                  item.category ===
                    product.category &&
                  item.id !== product.id
              )
              .slice(0, 4)
              .map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                />
              ))}
          </div>
        </section>
      </div>
    </section>
  );
}