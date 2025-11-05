import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getSinglePokemon } from "../utils/api";

export default function Pokemon() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState([]);

  const fetchSinglePokemon = async () => {
    const pokemon = await getSinglePokemon(id);
    setPokemon(pokemon);
  };

  useEffect(() => {
    fetchSinglePokemon();
  }, []);

  return (
    <div>
      <h2>{pokemon.name}</h2>
      {/* <img src={pokemon.sprites.front_default} alt="" /> */}
    </div>
  );
}
