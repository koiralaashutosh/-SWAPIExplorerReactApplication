import { useEffect, useState } from "react";

const People = () => {
  const [people, setPeople] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("https://swapi.py4e.com/api/people/");
      const data = await res.json();
      setPeople(data.results);
    };
    load();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>People</h2>
      {people.map((p) => (
        <div key={p.url} style={box}>
          <strong>{p.name}</strong>
          <div>Gender: {p.gender}</div>
          <div>Birth: {p.birth_year}</div>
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

export default People;
