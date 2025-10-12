import { Link, Outlet } from "react-router-dom"
import CartWidget from "./CartWidget"

function Layout() {
  return (
    <>
      <nav className="nav">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            Isavelita
          </Link>

          <ul className="nav-menu">
            <li>
              <Link to="/">Inicio</Link>
            </li>
            <li>
              <Link to="/products">Productos</Link>
            </li>
            <li>
              <Link to="/about">Acerca</Link>
            </li>
            <li>
              <CartWidget />
            </li>
          </ul>
        </div>
      </nav>
      <Outlet/>
    </>
  )
}

export default Layout
