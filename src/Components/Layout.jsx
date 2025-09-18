import { Link, Outlet } from "react-router-dom"

function Layout() {
  return (
    <>
      <nav className="nav">
        <ul>
          <li>
            <Link to={"/"}>Inicio</Link>
          </li>
          <li>
            <Link to={"/products"}>Productos</Link>
          </li>
        </ul>
      </nav>
      <Outlet/>
    </>
  )
}

export default Layout