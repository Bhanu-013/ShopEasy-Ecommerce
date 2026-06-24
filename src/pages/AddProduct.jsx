import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/products",
        product
      );

      alert("✅ Product Added Successfully");

      setProduct({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        image: "",
      });

      navigate("/products");
    } catch (error) {
      alert("❌ Failed To Add Product");
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#2563eb,#7c3aed)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          width: "550px",
          background: "white",
          padding: "35px",
          borderRadius: "20px",
          boxShadow:
            "0px 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          ➕ Add New Product
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "25px",
          }}
        >
          Add products to your ShopEasy store
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={product.description}
            onChange={handleChange}
            required
            style={{
              ...inputStyle,
              height: "90px",
            }}
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">
              Select Category
            </option>
            <option value="Mobiles">
              📱 Mobiles
            </option>
            <option value="Laptops">
              💻 Laptops
            </option>
            <option value="Watches">
              ⌚ Watches
            </option>
            <option value="Shoes">
              👟 Shoes
            </option>
          </select>

          <input
            type="number"
            name="stock"
            placeholder="Stock Quantity"
            value={product.stock}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL (Optional)"
            value={product.image}
            onChange={handleChange}
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Add Product
          </button>
        </form>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "20px",
          }}
        >
          <Link
            to="/products"
            style={{
              textDecoration: "none",
              background: "#10b981",
              color: "white",
              padding: "10px 18px",
              borderRadius: "8px",
            }}
          >
            ← Products
          </Link>

          <Link
            to="/"
            style={{
              textDecoration: "none",
              background: "#64748b",
              color: "white",
              padding: "10px 18px",
              borderRadius: "8px",
            }}
          >
            🏠 Home
          </Link>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  fontSize: "16px",
  boxSizing: "border-box",
};

export default AddProduct;