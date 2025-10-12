import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Styles.css";

function CartWidget() {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <Link to="/cart" title="Ver carrito">
      🛒
      {totalItems > 0 && (
        <span className="cart-badge">{totalItems}</span>
      )}
    </Link>
  );
}

export default CartWidget;

