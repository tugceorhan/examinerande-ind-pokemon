import { useState, useEffect } from "react";
import Pokemon from "./Pokemon";

function PokemonApplication() {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [pokemonData, setPokemonData] = useState(null);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
      .then((res) => res.json())
      .then((data) => {
        setPokemonList(data.results);
        if (data.results.length > 0) {
          setSelectedUrl(data.results[0].url);
        }
      });
  }, []);

  function handleGetPokemon() {
    if (!selectedUrl) return;

    fetch(selectedUrl)
      .then((res) => res.json())
      .then((data) => {
        setPokemonData(data);
      });
  }

  return (
    <div>
      <h2>Välj en Pokémon</h2>

      <select
        value={selectedUrl}
        onChange={(e) => setSelectedUrl(e.target.value)}
      >
        {pokemonList.map((poke) => (
          <option key={poke.name} value={poke.url}>
            {poke.name}
          </option>
        ))}
      </select>

      <button onClick={handleGetPokemon}>Hämta Pokémon</button>

      {pokemonData && <Pokemon pokemon={pokemonData} />}
    </div>
  );
}

export default PokemonApplication;