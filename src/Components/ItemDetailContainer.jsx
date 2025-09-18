import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";
import "./Styles.css";

function ItemDetailContainer() {
  
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch("/productos.json")
      .then((resp) => {
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        return resp.json();
      })
      .then((data) => {
        setProduct(data.find((art) => String(art.id) === String(id)) || null);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        import("../productos").then((mod) => {
          setProduct((mod.default || []).find((art) => String(art.id) === String(id)) || null);
          setLoading(false);
        });
      });
  }, [id]);

  if (loading) return <p>Cargando detalle...</p>;
  if (!product) return <p>Producto no encontrado</p>;

  return (
    <ItemDetail product={product} />
  );
}

export default ItemDetailContainer;
