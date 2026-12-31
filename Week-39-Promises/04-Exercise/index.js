const getPokemon = async (id) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) {
    throw new Error(`Pokemon with ID ${id} not found`);
  }
  return response.json();
};

const showAll = () => {
  Promise.all([getPokemon(1), getPokemon(4), getPokemon(7)])
    .then((pokemons) => pokemons.map((pokemon) => pokemon.name))
    .then((pokemonNames) => pokemonNames.forEach((name) => console.log(name)))
    .catch((error) => console.error(error.message));
};
showAll();

/*
 node Week-39-Promises\04-Exercise\index.js
 */
