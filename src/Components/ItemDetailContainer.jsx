import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../firebase/productService";
import ItemDetail from "./ItemDetail";
import Loader from "./Loader";
import "./Styles.css";

function ItemDetailContainer() {

  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await getProductById(id);
        setProduct(productData);
        setLoading(false);
      } catch (error) {
        console.error("Error obteniendo producto:", error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loader message="Cargando detalle del producto..." />;
  if (!product) return (
    <div className="error-message">
      <h2>Producto no encontrado</h2>
    </div>
  );

  return (
    <ItemDetail product={product} />
  );
}

export default ItemDetailContainer;
