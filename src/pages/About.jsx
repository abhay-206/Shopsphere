import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="about-hero">
          <div>
            <span className="eyebrow">
              OUR STORY
            </span>

            <h1>
              We believe everyday products
              should be better.
            </h1>

            <p>
              Shopsphere was created around one simple
              idea: you shouldn't have to choose
              between beautiful design, reliable
              quality and a fair price.
            </p>

            <Link
              to="/shop"
              className="btn btn-primary"
            >
              Explore our collection →
            </Link>
          </div>

          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Shopsphere store"
          />
        </div>

        <div className="about-values">
          <div>
            <span>01</span>
            <h2>Quality</h2>
            <p>
              We focus on products that are
              useful, durable and thoughtfully
              designed.
            </p>
          </div>

          <div>
            <span>02</span>
            <h2>Design</h2>
            <p>
              We believe great products should
              feel as good as they look.
            </p>
          </div>

          <div>
            <span>03</span>
            <h2>People</h2>
            <p>
              Our customers are at the center of
              every decision we make.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}