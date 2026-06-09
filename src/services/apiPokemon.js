const getAllPokemons = async (signal) => {
  try {
    const request = await fetch("https://tyradex.app/api/v1/pokemon", { signal });

    if (!request.ok) {
      // gérer l'erreur. Voir pour afficher quelque chose.
    }

    const data = await request.json();
    return { data };
  } catch (error) {
    return { error };
  }
};

export { getAllPokemons };
