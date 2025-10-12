import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";
import "./Styles.css";

function Cart() {
  const { cart, getTotalPrice, clearCart } = useCart();
  const total = getTotalPrice();

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Tu carrito está vacío</h2>
        <p>¡Agrega productos para comenzar a comprar!</p>
        <Link to="/products" className="btn-primary">
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Carrito de Compras</h1>
      
      <div className="cart-items">
        {cart.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <h2>Total:</h2>
          <h2 className="total-price">${total.toLocaleString()}</h2>
        </div>

        <div className="cart-actions">
          <button onClick={clearCart} className="btn-secondary">
            Vaciar carrito
          </button>
          <button className="btn-primary">
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;

