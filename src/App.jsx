import { useState } from "react";
import PokemonApplication from "./PokemonApplication";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="container">
      {!started ? (
        <button onClick={() => setStarted(true)}>Start Pokemon App</button>
      ) : (
        <PokemonApplication />
      )}
    </div>
  );
}

export default App;