import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#222",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h2>ShopEasy</h2>

      <div>
        <Link
          to="/products"
          style={{
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
          }}
        >
          Products
        </Link>

        <Link
          to="/orders"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Orders
        </Link>
        <Link
  to="/cart"
  style={{
    color: "white",
    textDecoration: "none",
    marginRight: "20px",
  }}
>
  Cart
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
      </div>
    </nav>
  );
}

export default Navbar;