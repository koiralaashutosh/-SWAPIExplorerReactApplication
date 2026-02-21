import { useEffect, useState } from "react";

const Species = () => {
  const [species, setSpecies] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("https://swapi.py4e.com/api/species/");
      const data = await res.json();
      setSpecies(data.results);
    };
    load();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Species</h2>
      {species.map((s) => (
        <div key={s.url} style={box}>
          <strong>{s.name}</strong>
          <div>Classification: {s.classification}</div>
          <div>Language: {s.language}</div>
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

export default Species;
