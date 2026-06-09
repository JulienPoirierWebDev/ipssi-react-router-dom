import { useState } from "react";
import Fylo from "./components/fylo/Fylo";
import Pokedex from "./components/pokedex/Pokedex";

function App() {
  const [page, setPage] = useState("Pokedex");
  const [messageVisible, setMessageVisible] = useState(false);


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

      <button
        onMouseEnter={() => {
          setMessageVisible(true);
        }}
        onMouseLeave={() => setMessageVisible(false)}
      >
        Voir le message
      </button>
      {messageVisible ? "Ceci est un message secret" : "Rien a voir"}
    </>
  );
}

export default App;
