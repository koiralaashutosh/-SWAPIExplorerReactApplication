import { useEffect, useState } from "react";

const Films = () => {
  const [films, setFilms] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("https://swapi.py4e.com/api/films/");
      const data = await res.json();
      setFilms(data.results);
    };
    load();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Films</h2>
      {films.map((f) => (
        <div key={f.url} style={box}>
          <strong>{f.title}</strong>
          <div>Director: {f.director}</div>
          <div>Release: {f.release_date}</div>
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

export default Films;
