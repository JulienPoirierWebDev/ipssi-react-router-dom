import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Fylo from "./components/fylo/Fylo.jsx";
import Pokedex from "./components/pokedex/Pokedex.jsx";
import "./index.css";
import Layout from "./pages/Layout.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <p>404</p>,
    children: [
      {
        path: "/",
        element: <Fylo />,
      },
      { path: "/pokedex", element: <Pokedex /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
