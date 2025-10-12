import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ItemCount from "./ItemCount";
import "./Styles.css";

function ItemDetail({ product }) {
  const [quantityAdded, setQuantityAdded] = useState(0);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (quantity) => {
    addToCart(product, quantity);
    setQuantityAdded(quantity);
  };

  const handleGoToCart = () => {
    navigate("/cart");
  };

  const handleContinueShopping = () => {
    navigate("/products");
  };

  return (
    <article className="product-detail">
      <img
        src={product.imagen}
        alt={product.nombre}
        className="product-detail-image"
      />
      <div className="product-detail-info">
        <h1>{product.nombre}</h1>
        <p className="product-detail-price">
          Precio: ${product.precio?.toLocaleString() || product.precio}
        </p>
        <p className="product-detail-description">{product.descripcion}</p>

        {quantityAdded === 0 ? (
          <ItemCount onAdd={handleAddToCart} stock={10} />
        ) : (
          <div className="product-detail-actions">
            <p className="success-message">Producto agregado al carrito</p>
            <button onClick={handleGoToCart} className="btn-primary">
              Ir al carrito
            </button>
            <button onClick={handleContinueShopping} className="btn-secondary">
              Seguir comprando
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default ItemDetail;
