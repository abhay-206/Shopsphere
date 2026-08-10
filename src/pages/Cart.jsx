import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    subtotal,
    shipping,
    total,
    updateQuantity,
    removeFromCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <section className="page-section">
        <div className="container empty-state">
          <div>🛒</div>

          <h1>Your cart is empty</h1>

          <p>
            Looks like you haven't added anything
            yet.
          </p>

          <Link
            to="/shop"
            className="btn btn-primary"
          >
            Continue shopping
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
            YOUR SHOPPING BAG
          </span>

          <h1>Shopping cart</h1>
        </div>

        <div className="cart-layout">
          <div className="cart-products">
            {cart.map((item) => (
              <div
                className="cart-product"
                key={item.cartId}
              >
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="cart-product-info">
                  <span>
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>

                  {item.size && (
                    <small>
                      Size: {item.size}
                    </small>
                  )}

                  {item.color && (
                    <small>
                      Color: {item.color}
                    </small>
                  )}

                  <strong>
                    ${item.price}
                  </strong>
                </div>

                <div className="cart-quantity">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.cartId,
                        item.quantity - 1
                      )
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.cartId,
                        item.quantity + 1
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <div className="cart-line-total">
                  $
                  {(
                    item.price *
                    item.quantity
                  ).toFixed(2)}
                </div>

                <button
                  className="remove-cart"
                  onClick={() =>
                    removeFromCart(item.cartId)
                  }
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <aside className="cart-summary-card">
            <h2>Order summary</h2>

            <div>
              <span>Subtotal</span>
              <strong>
                ${subtotal.toFixed(2)}
              </strong>
            </div>

            <div>
              <span>Shipping</span>
              <strong>
                {shipping === 0
                  ? "FREE"
                  : `$${shipping.toFixed(2)}`}
              </strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>
                ${total.toFixed(2)}
              </strong>
            </div>

            <Link
              to="/checkout"
              className="btn btn-primary full"
            >
              Proceed to checkout →
            </Link>

            <Link
              to="/shop"
              className="continue-shopping"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}