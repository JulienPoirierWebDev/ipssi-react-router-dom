import { useEffect, useState } from "react";
import { getAllPokemons } from "./../../services/apiPokemon";
import PokeCard from "./PokeCard";

const Pokedex = () => {
  // partie logique
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  // partie visuelle
  useEffect(() => {
    console.log("APP SE MONTE");
    //const controller = new AbortController();
    //const signal = controller.signal;
    const doEffect = async () => {
      const response = await getAllPokemons();
      setPokemons(response.data);
      setLoading(false);
    };

    doEffect();
    //getAllPokemons(signal);
    return () => {
      console.log("APP SE DEMONTE");
      //controller.abort("démontage composant");
    };
  }, []);
  return (
    <div className="grid">
      {loading && <p>Chargement en cours</p>}
      {pokemons.map(
        (onePokemon) =>
          onePokemon.pokedex_id !== 0 && (
            <PokeCard key={onePokemon.pokedex_id} pokemon={onePokemon} />
          ),
      )}
    </div>
  );
};

export default Pokedex;
