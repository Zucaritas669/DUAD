const getPokemon = async (id) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) {
    throw new Error(`Pokemon with ID ${id} not found`);
  }
  return response.json();
};

const showAll = async () => {
  try {
    const pokemonPromises = await Promise.all([
      getPokemon(1),
      getPokemon(4),
      getPokemon(7),
    ]);
    const pokemonNames = pokemonPromises.map((pokemon) => pokemon.name);
    pokemonNames.forEach((pokemon) => console.log(pokemon));
  } catch (error) {
    console.error(error.message);
  }
};
showAll();

/*
 node Week-39-Promises\04-Exercise\index.js
 */
