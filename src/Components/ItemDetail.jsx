
import "./Styles.css";

function ItemDetail({ product }) {
  
  return (
    <article className="product">
      <img 
        src={product.imagen} 
        alt={product.nombre}
      />
      <h1>{product.nombre}</h1>
      <p>Precio: ${product.precio?.toLocaleString() || product.precio}</p>
      <p>{product.descripcion}</p>
    </article>
  );
}

export default ItemDetail;
