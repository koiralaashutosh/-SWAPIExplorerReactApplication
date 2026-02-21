import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./HomePage";
import Films from "./Films";
import People from "./People";
import Planets from "./Planets";
import Species from "./Species";

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px 24px",
  background: "linear-gradient(90deg,#0f172a,#1e293b)",
  color: "white",
};

const menuStyle = {
  display: "flex",
  gap: "14px",
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  background: "rgba(255,255,255,0.08)",
};

function App() {
  return (
    <>
      <nav style={navStyle}>
        <div style={{ fontWeight: "bold", fontSize: "18px" }}>
          SWAPI Explorer
        </div>

        <div style={menuStyle}>
          <Link style={linkStyle} to="/">
            Home
          </Link>
          <Link style={linkStyle} to="/films">
            Films
          </Link>
          <Link style={linkStyle} to="/people">
            People
          </Link>
          <Link style={linkStyle} to="/planets">
            Planets
          </Link>
          <Link style={linkStyle} to="/species">
            Species
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/films" element={<Films />} />
        <Route path="/people" element={<People />} />
        <Route path="/planets" element={<Planets />} />
        <Route path="/species" element={<Species />} />
      </Routes>
    </>
  );
}

export default App;
