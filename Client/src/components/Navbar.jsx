import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">User Dashboard</div>
      <ul className="navbar-links">
        <li>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/add"
            className={location.pathname === "/add" ? "active" : ""}
          >
            Add User
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
