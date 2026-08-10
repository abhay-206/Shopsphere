import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const {
    cart,
    subtotal,
    shipping,
    total,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  const [submitted, setSubmitted] =
    useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      items: cart,
      total,
      status: "Processing",
    };

    const oldOrders = JSON.parse(
      localStorage.getItem("Shopsphere-orders") || "[]"
    );

    localStorage.setItem(
      "Shopsphere-orders",
      JSON.stringify([
        order,
        ...oldOrders,
      ])
    );

    clearCart();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="page-section">
        <div className="container success-page">
          <div className="success-icon">
            ✓
          </div>

          <h1>
            Order placed successfully!
          </h1>

          <p>
            Thank you for shopping with Shopsphere.
            Your order has been received.
          </p>

          <div className="success-actions">
            <Link
              to="/orders"
              className="btn btn-primary"
            >
              View orders
            </Link>

            <Link
              to="/shop"
              className="btn btn-outline"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="page-section">
        <div className="container empty-state">
          <h1>No items to checkout</h1>

          <Link
            to="/shop"
            className="btn btn-primary"
          >
            Go shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header left">
          <span className="eyebrow">
            SECURE CHECKOUT
          </span>

          <h1>Complete your order</h1>
        </div>

        <div className="checkout-layout">
          <form
            className="checkout-form"
            onSubmit={handleSubmit}
          >
            <div className="form-section">
              <h2>Contact information</h2>

              <input
                required
                type="email"
                placeholder="Email address"
              />
            </div>

            <div className="form-section">
              <h2>Shipping address</h2>

              <div className="two-columns">
                <input
                  required
                  placeholder="First name"
                />

                <input
                  required
                  placeholder="Last name"
                />
              </div>

              <input
                required
                placeholder="Address"
              />

              <div className="two-columns">
                <input
                  required
                  placeholder="City"
                />

                <input
                  required
                  placeholder="Postal code"
                />
              </div>

              <input
                required
                placeholder="Country"
                defaultValue="India"
              />
            </div>

            <div className="form-section">
              <h2>Payment</h2>

              <input
                required
                placeholder="Card number"
              />

              <div className="two-columns">
                <input
                  required
                  placeholder="MM / YY"
                />

                <input
                  required
                  placeholder="CVV"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary full"
            >
              Pay ${total.toFixed(2)}
            </button>
          </form>

          <aside className="checkout-summary">
            <h2>Your order</h2>

            {cart.map((item) => (
              <div
                className="checkout-item"
                key={item.cartId}
              >
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div>
                  <strong>
                    {item.title}
                  </strong>

                  <span>
                    Qty: {item.quantity}
                  </span>
                </div>

                <strong>
                  $
                  {(
                    item.price *
                    item.quantity
                  ).toFixed(2)}
                </strong>
              </div>
            ))}

            <div className="checkout-total-row">
              <span>Subtotal</span>
              <strong>
                ${subtotal.toFixed(2)}
              </strong>
            </div>

            <div className="checkout-total-row">
              <span>Shipping</span>
              <strong>
                {shipping === 0
                  ? "FREE"
                  : `$${shipping.toFixed(2)}`}
              </strong>
            </div>

            <div className="checkout-total-row final">
              <span>Total</span>
              <strong>
                ${total.toFixed(2)}
              </strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}