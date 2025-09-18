
import Item from "./Item";
import "./Styles.css";

function ItemList({ items, selectedCategory, onCategoryChange }) {
  
  return (
    <div id="container">
      
      <div className="buttons">
        <button onClick={() => onCategoryChange("")} className={selectedCategory === "" ? "active" : ""}>Todos</button>
        <button onClick={() => onCategoryChange("velas")} className={selectedCategory === "velas" ? "active" : ""}>Velas</button>
        <button onClick={() => onCategoryChange("moldes")} className={selectedCategory === "moldes" ? "active" : ""}>Moldes 3D</button>
        <button onClick={() => onCategoryChange("decoracion")} className={selectedCategory === "decoracion" ? "active" : ""}>Decoracion</button>
      </div>
      
      {}
      <div className="products">
        {items.map(item => (
          <Item key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

export default ItemList;
