import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = (product) => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert(product.name + " added to cart");
  };

  const cartItems =
    JSON.parse(localStorage.getItem("cart")) || [];

  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === "All" ||
        product.category === selectedCategory) &&
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          background: "#131921",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: "0",
          zIndex: "100",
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
            to="/cart"
            style={{
              color: "white",
              textDecoration: "none",
              marginRight: "20px",
            }}
          >
            Cart ({cartItems.length})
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
            to="/add-product"
            style={{
              color: "white",
              textDecoration: "none",
              marginRight: "20px",
            }}
          >
            Add Product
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

      {/* Hero Section */}
      <div
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          color: "white",
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "50px",
            marginBottom: "15px",
          }}
        >
          Welcome To ShopEasy
        </h1>

        <p
          style={{
            fontSize: "20px",
          }}
        >
          Find Mobiles, Laptops, Watches,
          Shoes and More
        </p>
      </div>

      {/* Products Section */}
      <div
        style={{
          background: "#f4f4f4",
          minHeight: "100vh",
          padding: "30px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Total Products: {filteredProducts.length}
        </h2>

        {/* Search */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "20px",
          }}
        >
          <input
            type="text"
            placeholder="Search Products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={{
              width: "400px",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        {/* Categories */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            flexWrap: "wrap",
            marginBottom: "30px",
          }}
        >
          {[
            "All",
            "Mobiles",
            "Laptops",
            "Watches",
            "Shoes",
          ].map((cat) => (
            <button
              key={cat}
              onClick={() =>
                setSelectedCategory(cat)
              }
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "25px",
                cursor: "pointer",
                background:
                  selectedCategory === cat
                    ? "#2563eb"
                    : "white",
                color:
                  selectedCategory === cat
                    ? "white"
                    : "black",
                fontWeight: "bold",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill,minmax(280px,1fr))",
            gap: "25px",
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              style={{
                background: "white",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow:
                  "0 4px 10px rgba(0,0,0,0.1)",
                transition: "0.3s",
              }}
            >
              <img
                src={
                  product.category === "Mobiles"
                    ? "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
                    : product.category ===
                      "Laptops"
                    ? "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
                    : product.category ===
                      "Shoes"
                    ? "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
                    : product.category ===
                      "Watches"
                    ? "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
                    : "https://images.unsplash.com/photo-1580910051074-3eb694886505"
                }
                alt={product.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "15px" }}>
                <h2>{product.name}</h2>

                <p style={{ color: "#666" }}>
                  {product.description}
                </p>

                <h3 style={{ color: "green" }}>
                  ₹ {product.price}
                </h3>

                <p>
                  <strong>Category:</strong>{" "}
                  {product.category}
                </p>

                <p>
                  <strong>Stock:</strong>{" "}
                  {product.stock}
                </p>

                <button
                  onClick={() =>
                    addToCart(product)
                  }
                  style={{
                    width: "100%",
                    padding: "12px",
                    background: "#ff9900",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Products;