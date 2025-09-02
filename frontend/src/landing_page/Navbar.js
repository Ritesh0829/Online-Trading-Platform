import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar shadow">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center w-100 py-2">
          <Link to="/" className="navbar-brand">
            <img
              src="media/images/logo.svg"
              style={{ height: "40px" }}
              alt="Logo"
            />
          </Link>
          
          <ul className="navbar-nav d-flex" style={{ flexDirection: "row", gap: "2rem", alignItems: "center" }}>
            <li>
              <Link to="/about" className="nav-link">
                About
              </Link>
            </li>
            <li>
              <Link to="/product" className="nav-link">
                Product
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="nav-link">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/support" className="nav-link">
                Support
              </Link>
            </li>
            <li>
              <Link to="/login" className="nav-link text-primary">
                Login
              </Link>
            </li>
            <li>
              <Link to="/signup" className="btn btn-primary">
                Signup
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
