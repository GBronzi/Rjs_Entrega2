import { useEffect, useState } from "react";
import { getProducts } from "../firebase/productService";
import ItemList from "./ItemList";
import Loader from "./Loader";
import "./Styles.css";

function ItemListContainer() {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectCategory, setSelectCategory] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const products = await getProducts();
        setItems(products);
        setLoading(false);
      } catch (error) {
        console.error("Error obteniendo productos:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredItems = selectCategory ? 
    items.filter((item) => item.categoria === selectCategory)
    : items;

  const handleCategoryChange = (category) => {
    setSelectCategory(category);
  };

  if (loading) return <Loader message="Cargando productos..." />;

  return (
    <ItemList
      items={filteredItems}
      selectedCategory={selectCategory}
      onCategoryChange={handleCategoryChange}
    />
  );
}

export default ItemListContainer;
