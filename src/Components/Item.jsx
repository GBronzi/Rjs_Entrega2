
import { Link } from "react-router-dom";

function Item({ nombre, imagen, img, precio, id }) {
  
  return (
    <Link to={`/products/${id}`} className="card">
      <img 
        src={imagen || ""} 
        alt={nombre} 
        loading="lazy"
      />
      <h2>{nombre}</h2>
      <p>Precio: ${precio}</p>
    </Link>
  );
}

export default Item;
