import axios from "axios";

export const getPokemons = async () => {
  const {
    data: { results },
  } = await axios.get("https://pokeapi.co/api/v2/pokemon");

  const pokemons = await Promise.all(
    results.map(async ({ url }) => {
      const { data } = await axios.get(url);
      return data;
    })
  );
  return pokemons;
};

export const getSinglePokemon = async (id) => {
  const { data } = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
  return data;
};
