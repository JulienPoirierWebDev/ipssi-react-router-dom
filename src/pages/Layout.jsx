import { Link, Outlet } from "react-router";

const Layout = () => {
  return (
    <>
      <nav>
        <Link to={{ pathname: "/" }}>Accueil</Link>
        <Link to={{ pathname: "/pokedex" }}>Pokedex</Link>
      </nav>

      <Outlet />
    </>
  );
};

export default Layout;
