export default function PokeSearch({ input, setInput, filterPokemon }) {
  return (
    <div className="PokeSearch">
      <label htmlFor="input-tamplate">Search pokemon name or number</label>
      <input
        type="text"
        id="input-tamplate"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
        }}
      />
      <button
        onClick={() => {
          filterPokemon(input);
          setInput("");
        }}
      >
        Search
      </button>
    </div>
  );
}
