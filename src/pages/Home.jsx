import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ margin: 0, padding: 0 }}>
      {/* Navbar */}
      <nav
        style={{
          background: "#0f172a",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 60px",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <h2 style={{ margin: 0 }}>
          🛒 ShopEasy
        </h2>

        <div>
          <Link
            to="/login"
            style={{
              color: "white",
              textDecoration: "none",
              marginRight: "25px",
              fontSize: "18px",
            }}
          >
            Login
          </Link>

          <Link
            to="/register"
            style={{
              background: "#f59e0b",
              color: "white",
              textDecoration: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "white",
          padding: "20px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "70px",
              marginBottom: "20px",
            }}
          >
            Shop Smart.
            <br />
            ShopEasy.
          </h1>

          <p
            style={{
              fontSize: "24px",
              maxWidth: "700px",
              margin: "auto",
              lineHeight: "1.8",
            }}
          >
            Discover premium electronics,
            fashion, mobiles and accessories
            at unbeatable prices.
          </p>

          <div style={{ marginTop: "40px" }}>
            <Link
              to="/register"
              style={{
                background: "#f59e0b",
                color: "white",
                padding: "15px 35px",
                borderRadius: "10px",
                textDecoration: "none",
                marginRight: "15px",
                fontWeight: "bold",
              }}
            >
              Start Shopping
            </Link>

            <Link
              to="/login"
              style={{
                background: "white",
                color: "#111827",
                padding: "15px 35px",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        style={{
          padding: "80px 50px",
          background: "#f8fafc",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "50px",
          }}
        >
          Why Choose ShopEasy?
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "30px",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow:
                "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2>🚚 Fast Delivery</h2>
            <p>
              Get your products delivered
              quickly and safely.
            </p>
          </div>

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow:
                "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2>💰 Best Prices</h2>
            <p>
              Affordable prices and amazing
              deals every day.
            </p>
          </div>

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow:
                "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2>🔒 Secure Payments</h2>
            <p>
              100% safe and secure online
              transactions.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#0f172a",
          color: "white",
          textAlign: "center",
          padding: "30px",
        }}
      >
        <h2>🛒 ShopEasy</h2>

        <p>
          Your Trusted Online Shopping Partner
        </p>

        <p>
          © 2026 ShopEasy. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;