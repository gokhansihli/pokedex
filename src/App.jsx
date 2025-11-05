import "./App.css";
import Header from "../components/Header";
import Pokesearch from "../components/PokeSearch";
import SurpriseMe from "../components/SurpriseMe";
import PokeGrid from "../components/PokeGrid";
import Pokemon from "../components/pokemon";
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import { getPokemons } from "../utils/api";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [input, setInput] = useState("");
  const [isloading, setIsLoading] = useState(true);
  const [hasErrored, setHasErrored] = useState(null);

  const fetchPokemons = async () => {
    try {
      const pokemons = await getPokemons();
      setPokemons(pokemons);
      setIsLoading(false);
    } catch (error) {
      setHasErrored(error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemons();
  }, []);

  return (
    <div className="App">
      <Header />

      <Pokesearch input={input} setInput={setInput} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              {isloading ? <p>Loading...</p> : <PokeGrid pokemons={pokemons} />}
              <SurpriseMe />
            </>
          }
        />
        <Route
          path="/pokemon/:id"
          element={isloading ? <p>Loading...</p> : <Pokemon />}
        />
      </Routes>
    </div>
  );
}

export default App;
