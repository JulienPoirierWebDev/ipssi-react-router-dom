import styles from "./PokeCard.module.css";

const PokeCard = ({ pokemon }) => {
  return (
    <div className={styles.card}>
      <p>{pokemon.name.fr}</p>
      <img className={styles.image} src={pokemon.sprites.regular} alt="" />
      <div className={styles.types}>
        {pokemon.types?.map((type) => (
          <div key={type.name}>
            <img className={styles.image} src={type.image} alt={type.name} />
          </div>
        ))}
      </div>
      {pokemon.evolution?.next && <p>{pokemon.evolution.next[0].name}</p>}
    </div>
  );
};

export default PokeCard;
