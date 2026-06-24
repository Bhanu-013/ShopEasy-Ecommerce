import { Link } from "react-router-dom";

function Orders() {
  const orders = [
    {
      id: 1,
      product: "iPhone 15",
      quantity: 2,
      price: 160000,
      status: "Delivered",
    },
    {
      id: 2,
      product: "Samsung S25",
      quantity: 1,
      price: 70000,
      status: "Processing",
    },
  ];

  return (
    <div>
      <nav
        style={{
          background: "#131921",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>🛒 ShopEasy</h2>

        <div>
          <Link
            to="/products"
            style={{
              color: "white",
              textDecoration: "none",
              marginRight: "20px",
            }}
          >
            Products
          </Link>

          <Link
            to="/orders"
            style={{
              color: "white",
              textDecoration: "none",
              marginRight: "20px",
            }}
          >
            Orders
          </Link>

          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Logout
          </Link>
        </div>
      </nav>

      <div
        style={{
          background: "#f4f4f4",
          minHeight: "100vh",
          padding: "30px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          My Orders
        </h1>

        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "20px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{order.product}</h3>

            <p>
              <strong>Quantity:</strong> {order.quantity}
            </p>

            <p>
              <strong>Total Price:</strong> ₹ {order.price}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color:
                    order.status === "Delivered"
                      ? "green"
                      : "orange",
                  fontWeight: "bold",
                }}
              >
                {order.status}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;