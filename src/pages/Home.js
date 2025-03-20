import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold">Welcome to Rapid Civic Issue Solver</h1>
      <p className="text-lg mt-4">Report civic issues easily and get them resolved!</p>

      {/* ✅ Centered Navigation Links */}
      <div className="mt-10 space-y-4">
        <Link to="/register" className="bg-blue-500 text-white px-6 py-3 rounded-md block text-xl">Register Complaint</Link>
        <Link to="/status" className="bg-green-500 text-white px-6 py-3 rounded-md block text-xl">Complaint Status</Link>
        <Link to="/department-login" className="bg-red-500 text-white px-6 py-3 rounded-md block text-xl">Department Login</Link>
      </div>
    </div>
  );
};

export default Home;
