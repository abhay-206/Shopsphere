import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";
import { categories, products } from "../data/products";

export default function Home() {
  const featured = products.filter(
    (product) => product.featured
  );

  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              NEW COLLECTION 2026
            </span>

            <h1>
              Better things.
              <br />
              <em>Better living.</em>
            </h1>

            <p>
              Discover carefully selected products
              designed to make your everyday life
              simpler, smarter and more stylish.
            </p>

            <div className="hero-buttons">
              <Link
                to="/shop"
                className="btn btn-primary"
              >
                Shop Collection →
              </Link>

              <Link
                to="/about"
                className="btn btn-outline"
              >
                Discover Shopsphere
              </Link>
            </div>

            <div className="hero-trust">
              <span>✓ Free shipping over $100</span>
              <span>✓ 30-day returns</span>
              <span>✓ Secure checkout</span>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
              alt="Shopsphere collection"
            />

            <div className="hero-floating-card">
              <span>NEW</span>
              <strong>Spring Collection</strong>
              <small>Explore now →</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                SHOP BY CATEGORY
              </span>

              <h2>Find your style.</h2>
            </div>

            <Link to="/shop">
              View all →
            </Link>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                CURATED FOR YOU
              </span>

              <h2>Featured products.</h2>
            </div>

            <Link to="/shop">
              Shop all →
            </Link>
          </div>

          <div className="product-grid">
            {featured.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="promo-section">
        <div className="container promo-box">
          <div>
            <span className="eyebrow">
              LIMITED OFFER
            </span>

            <h2>
              Make room for
              <br />
              something new.
            </h2>

            <p>
              Enjoy up to 30% off selected
              products for a limited time.
            </p>

            <Link
              to="/shop"
              className="btn btn-dark"
            >
              Shop sale →
            </Link>
          </div>

          <div className="promo-symbol">
            ✦
          </div>
        </div>
      </section>

      <section className="benefit-section">
        <div className="container benefits">
          <div>
            <span>🚚</span>
            <h3>Free shipping</h3>
            <p>
              On all orders over $100.
            </p>
          </div>

          <div>
            <span>↩️</span>
            <h3>Easy returns</h3>
            <p>
              30-day hassle-free returns.
            </p>
          </div>

          <div>
            <span>🔒</span>
            <h3>Secure payment</h3>
            <p>
              Your payment is always protected.
            </p>
          </div>

          <div>
            <span>💬</span>
            <h3>Friendly support</h3>
            <p>
              We're here whenever you need us.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}