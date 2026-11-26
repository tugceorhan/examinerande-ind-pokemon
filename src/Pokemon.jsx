function Pokemon({ pokemon }) {
  return (
    <div className="card">
      <h3>{pokemon.name}</h3>

      <img src={pokemon.sprites.front_default} alt={pokemon.name} />

      <p>Typ: {pokemon.types.map((item) => item.type.name).join(", ")}</p>
      <p>Vikt: {pokemon.weight / 10} kg</p>
      <p>Längd: {pokemon.height / 10} m</p>
    </div>
  );
}

export default Pokemon;