import "./App.css";
import { NavLink, Routes, Route } from "react-router-dom";
import Services from "./pages/Services";

function App() {
  return (
    <>
      <h1>Services Project</h1>

      <NavLink to="/services">Services</NavLink>

      <Routes>
        <Route path="/services" element={<Services />} />
      </Routes>
    </>
  );
}

export default App;
