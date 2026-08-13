import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import ScrollReveal from "../components/ScrollReveal";

export default function Shop() {
  const [searchParams] = useSearchParams();

  const initialCategory =
    searchParams.get("category") || "All";

  const initialSearch =
    searchParams.get("search") || "";

  const [category, setCategory] =
    useState(initialCategory);

  const [search, setSearch] =
    useState(initialSearch);

  const [sort, setSort] =
    useState("featured");

  const categories = [
    "All",
    "Fashion",
    "Shoes",
    "Accessories",
    "Electronics",
  ];

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const categoryMatch =
        category === "All" ||
        product.category === category;

      const searchMatch =
        product.title
          .toLowerCase()
          .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });

    if (sort === "price-low") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "price-high") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    if (sort === "rating") {
      result = [...result].sort(
        (a, b) => b.rating - a.rating
      );
    }

    return result;
  }, [category, search, sort]);

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">
            OUR COLLECTION
          </span>

          <h1>Shop all products</h1>

          <p>
            Discover our complete collection of
            everyday essentials.
          </p>
        </div>

        <div className="shop-controls">
          <div className="category-tabs">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setCategory(item)
                }
              >
                {item}
              </button>
            ))}
          </div>

          <div className="shop-actions">
            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search products..."
            />

            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
            >
              <option value="featured">
                Featured
              </option>
              <option value="price-low">
                Price: Low to high
              </option>
              <option value="price-high">
                Price: High to low
              </option>
              <option value="rating">
                Top rated
              </option>
            </select>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
              {filteredProducts.map((product, index) => (
            <ScrollReveal
                key={product.id}
                delay={index * 120}>
                <ProductCard product={product} />
             </ScrollReveal>
                ))}
          </div>
        ) : (
          <div className="empty-state">
            <div>🔍</div>
            <h2>No products found</h2>
            <p>
              Try another search or category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}