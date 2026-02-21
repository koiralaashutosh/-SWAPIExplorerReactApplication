import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div
      style={{
        padding: "40px",
        textAlign: "center",
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>
        Star Wars Explorer
      </h1>

      <p style={{ fontSize: "18px", opacity: 0.8 }}>
        Browse Films, People, Planets and Species from SWAPI
      </p>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        <Link to="/films" style={link}>
          <div style={card}>Films</div>
        </Link>

        <Link to="/people" style={link}>
          <div style={card}>People</div>
        </Link>

        <Link to="/planets" style={link}>
          <div style={card}>Planets</div>
        </Link>

        <Link to="/species" style={link}>
          <div style={card}>Species</div>
        </Link>
      </div>
    </div>
  );
};

const card = {
  padding: "20px 30px",
  background: "#1e293b",
  borderRadius: "10px",
  fontSize: "18px",
};

const link = {
  textDecoration: "none",
  color: "white",
};

export default HomePage;
