const getPokemon = async (id) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) {
    throw new Error(`Pokemon with ID ${id} not found`);
  }
  return response.json();
};

const showAll = async () => {
  try {
    const pokemonPromises = await Promise.any([
      getPokemon(2),
      getPokemon(4),
      getPokemon(7),
    ]);
    console.log(pokemonPromises.name);
  } catch (error) {
    console.error(error.message);
  }
};
showAll();

/*
 node Week-39-Promises\05-Exercise\index.js
 */
