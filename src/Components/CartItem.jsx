import { useCart } from "../context/CartContext";
import "./Styles.css";

function CartItem({ item }) {
  const { removeFromCart } = useCart();

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const subtotal = item.precio * item.quantity;

  return (
    <div className="cart-item">
      <img
        src={item.imagen}
        alt={item.nombre}
        className="cart-item-image"
      />

      <div className="cart-item-info">
        <h3>{item.nombre}</h3>
        <p className="cart-item-price">
          Precio unitario: ${item.precio?.toLocaleString()}
        </p>
        <p className="cart-item-quantity-text">
          Cantidad: {item.quantity}
        </p>
      </div>

      <div className="cart-item-subtotal">
        <p>Subtotal:</p>
        <p className="subtotal-price">${subtotal.toLocaleString()}</p>
      </div>

      <button onClick={handleRemove} title="Eliminar producto">
        🗑️
      </button>
    </div>
  );
}

export default CartItem;

