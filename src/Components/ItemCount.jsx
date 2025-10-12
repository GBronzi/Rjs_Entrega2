import { useState } from "react";
import "./Styles.css";

function ItemCount({ stock = 10, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial);

  const handleIncrement = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  const handleDecrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const handleAdd = () => {
    if (onAdd) {
      onAdd(count);
    }
  };

  return (
    <div className="item-count">
      <div className="item-count-controls">
        <button 
          onClick={handleDecrement} 
          disabled={count <= 1}
          className="item-count-btn"
        >
          -
        </button>
        <span className="item-count-number">{count}</span>
        <button 
          onClick={handleIncrement} 
          disabled={count >= stock}
          className="item-count-btn"
        >
          +
        </button>
      </div>
      <button 
        onClick={handleAdd} 
        className="item-count-add"
        disabled={stock === 0}
      >
        {stock === 0 ? "Sin stock" : "Agregar al carrito"}
      </button>
    </div>
  );
}

export default ItemCount;

