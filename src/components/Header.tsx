import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { state } = useCart();

  return (
    <header
      style={{
        padding: "10px",
        backgroundColor: "#f5f5f5",
        textAlign: "center",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "24px" }}>React Training</h1>
      <div>
        <Link to="/" style={{ margin: "0 10px" }}>
          Home
        </Link>
        <Link to="/user-registration" style={{ margin: "0 10px" }}>
          User Registration
        </Link>
        <Link to="/products" style={{ margin: "0 10px" }}>
          Products
        </Link>
        <Link to="/cart" style={{ margin: "0 10px", position: "relative" }}>
          Cart
          {state.itemCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-8px",
                right: "-8px",
                backgroundColor: "#dc3545",
                color: "white",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "12px",
                minWidth: "18px",
                height: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {state.itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};

export default Header;
