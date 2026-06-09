import { useState } from "react";
import Fylo from "./components/fylo/Fylo";
import Pokedex from "./components/pokedex/Pokedex";

function App() {
  const [page, setPage] = useState("Pokedex");

  const handleClick = (event) => {
    console.log(event.target.textContent);
    setPage(event.target.textContent);
  };
  
  return (
    <>
      <div>
        <button onClick={handleClick}>Pokedex</button>
        <button onClick={handleClick}>Fylo</button>
      </div>
      {page === "Fylo" && <Fylo />}
      {page === "Pokedex" && <Pokedex />}
    </>
  );
}

export default App;
