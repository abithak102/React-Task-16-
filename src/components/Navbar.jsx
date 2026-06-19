import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { HospitalContext } from "../context/HospitalContext";

function Navbar() {
  const { hospitalName } =
    useContext(HospitalContext);

  return (
    <nav className="navbar">
      <h2>🏥 {hospitalName}</h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/doctors">Doctors</NavLink>
        <NavLink to="/patients">Patients</NavLink>
        <NavLink to="/appointments">
          Appointments
        </NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;