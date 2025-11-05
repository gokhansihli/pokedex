import PokeCard from "./PokeCard";

export default function PokeGrid({ pokemons }) {
  return (
    <div className="PokeGrid">
      {pokemons.map((pokemon) => {
        return <PokeCard key={pokemon.id} pokemon={pokemon} />;
      })}
    </div>
  );
}
