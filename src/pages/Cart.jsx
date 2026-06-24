import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCartItems(cart);
  }, []);

  const handleCheckout = () => {
    localStorage.setItem(
      "orders",
      JSON.stringify(cartItems)
    );

    localStorage.removeItem("cart");

    alert("✅ Order Placed Successfully");

    setCartItems([]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        background: "#f4f4f4",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        🛍️ Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div
          style={{
            textAlign: "center",
          }}
        >
          <h2>Your Cart Is Empty</h2>

          <Link
            to="/products"
            style={{
              display: "inline-block",
              marginTop: "20px",
              padding: "12px 20px",
              background: "#2563eb",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
            }}
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div
              key={index}
              style={{
                background: "white",
                padding: "20px",
                marginBottom: "15px",
                borderRadius: "10px",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <h4>₹ {item.price}</h4>
            </div>
          ))}

          <button
            onClick={handleCheckout}
            style={{
              width: "100%",
              padding: "15px",
              background: "green",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;