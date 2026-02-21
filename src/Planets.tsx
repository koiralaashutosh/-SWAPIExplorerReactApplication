import { useEffect, useState } from "react";

const Planets = () => {
  const [planets, setPlanets] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("https://swapi.py4e.com/api/planets/");
      const data = await res.json();
      setPlanets(data.results);
    };
    load();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Planets</h2>
      {planets.map((p) => (
        <div key={p.url} style={box}>
          <strong>{p.name}</strong>
          <div>Climate: {p.climate}</div>
          <div>Population: {p.population}</div>
        </div>
      ))}
    </div>
  );
};

const box = {
  marginBottom: "10px",
  border: "1px solid #ccc",
  padding: "10px",
  borderRadius: "6px",
};

export default Planets;
