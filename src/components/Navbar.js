import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-lg font-bold">Rapid Civic Issue Solver</h1>
      <div>
        <Link to="/" className="mx-4">Home</Link>
        <Link to="/register" className="mx-4">Register Complaint</Link>
        <Link to="/status" className="mx-4">Complaint Status</Link>
        <Link to="/department-login" className="mx-4">Department Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
