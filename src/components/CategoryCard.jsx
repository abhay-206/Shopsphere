import { Link } from "react-router-dom";

export default function CategoryCard({
  category,
}) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(
        category.name
      )}`}
      className="category-card"
    >
      <img
        src={category.image}
        alt={category.name}
      />

      <div className="category-overlay">
        <h3>{category.name}</h3>
        <span>Shop now →</span>
      </div>
    </Link>
  );
}