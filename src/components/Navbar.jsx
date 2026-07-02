import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const items = useSelector((state) => state.cart.items);

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#2e7d32",
        padding: "15px",
        color: "white",
      }}
    >
      <h2>🌿 Paradise Nursery</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link style={{ color: "white" }} to="/">
          Home
        </Link>

        <Link style={{ color: "white" }} to="/plants">
          Plants
        </Link>

        <Link style={{ color: "white" }} to="/cart">
          🛒 Cart ({totalItems})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;