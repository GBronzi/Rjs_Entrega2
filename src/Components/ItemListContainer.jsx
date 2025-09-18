import { useEffect, useState } from "react";
import productosArtesanales from "../productos";
import ItemList from "./ItemList";
import "./Styles.css";

function ItemListContainer() {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectCategory, setSelectCategory] = useState("");

  useEffect(() => {
    fetch("/productos.json")
      .then((resp) => {
        if (!resp.ok) throw new Error("Error Fetch");
        return resp.json();
      })
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setItems(productosArtesanales);
        setLoading(false);
      });
  }, []);

  const filteredItems = selectCategory ? 
    items.filter((item) => item.categoria === selectCategory)
    : items;

  const handleCategoryChange = (category) => {
    setSelectCategory(category);
  };

  if (loading) return <p>Cargando productos...</p>;

  return (
    <ItemList 
      items={filteredItems}
      selectedCategory={selectCategory}
      onCategoryChange={handleCategoryChange}
    />
  );
}

export default ItemListContainer;
