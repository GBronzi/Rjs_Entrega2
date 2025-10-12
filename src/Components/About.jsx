import "./Styles.css";

function About() {
  return (
    <div className="about-container">
      <h1>Acerca de Isavelita</h1>
      <div className="about-content">
        <p>
          Bienvenido a <strong>Isavelita</strong>, tu tienda online de productos artesanales.
        </p>
        <p>
          Nos especializamos en la creación de velas aromáticas, decoración en cemento 
          y diseños únicos hechos a mano con amor y dedicación.
        </p>
        <h2>Nuestros Productos</h2>
        <ul>
          <li><strong>Velas Artesanales:</strong> Hechas con cera de soja y abeja, con aromas únicos.</li>
          <li><strong>Moldes 3D:</strong> Diseños creativos y originales para decorar tu hogar.</li>
          <li><strong>Decoración:</strong> Piezas de cemento de alta calidad para embellecer tus espacios.</li>
        </ul>
        <p>
          Cada producto es elaborado con materiales de primera calidad y con un cuidado 
          especial en cada detalle.
        </p>
      </div>
    </div>
  );
}

export default About;

