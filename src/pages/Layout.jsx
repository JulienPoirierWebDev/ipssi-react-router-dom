import { Link, Outlet } from "react-router";

const Layout = () => {
  return (
    <>
      <nav
        style={{
          margin: "0",
          padding: "20px",
          backgroundColor: "white",
          display: "flex",
          justifyContent: "space-around",
          color: "black",
        }}
      >
        <Link style={{ textDecoration: "none", color: "black" }} to={{ pathname: "/" }}>
          Accueil
        </Link>
        <Link style={{ textDecoration: "none", color: "black" }} to={{ pathname: "/pokedex" }}>
          Pokedex
        </Link>
      </nav>

      <Outlet />
    </>
  );
};

export default Layout;
