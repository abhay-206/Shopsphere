import { Link } from "react-router-dom";

export default function Orders() {
  const orders = JSON.parse(
    localStorage.getItem("Shopsphere-orders") ||
      "[]"
  );

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header left">
          <span className="eyebrow">
            ORDER HISTORY
          </span>

          <h1>My orders</h1>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div>📦</div>

            <h2>No orders yet</h2>

            <p>
              Your completed orders will appear
              here.
            </p>

            <Link
              to="/shop"
              className="btn btn-primary"
            >
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div
                className="order-card"
                key={order.id}
              >
                <div className="order-header">
                  <div>
                    <span>
                      Order #{order.id}
                    </span>

                    <small>
                      {order.date}
                    </small>
                  </div>

                  <strong className="order-status">
                    {order.status}
                  </strong>
                </div>

                <div className="order-items">
                  {order.items.map((item) => (
                    <div
                      key={item.cartId}
                      className="order-item"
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
                </div>

                <div className="order-total">
                  <span>Total</span>
                  <strong>
                    ${order.total.toFixed(2)}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}