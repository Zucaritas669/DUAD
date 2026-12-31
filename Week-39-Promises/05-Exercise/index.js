const getPokemon = async (id) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) {
    throw new Error(`Pokemon with ID ${id} not found`);
  }
  return response.json();
};

const showFirst = () => {
  Promise.any([getPokemon(1), getPokemon(4), getPokemon(7)])
    .then((pokemon) => console.log(pokemon.name))
    .catch(() => console.error("All requests failed"));
};
showAll();

/*
 node Week-39-Promises\05-Exercise\index.js
 */
