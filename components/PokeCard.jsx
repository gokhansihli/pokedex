import { Link } from "react-router";

export default function PokeCard({ pokemon }) {
  return (
    <div>
      <Link to={`/pokemon/${pokemon.id}`}>{pokemon.name}</Link>
    </div>
  );
}
