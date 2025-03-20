import React, { useState } from "react";

const DepartmentLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@department.com" && password === "password123") {
      alert("Login Successful!");
      // Redirect to complaints dashboard
      window.location.href = "/department-dashboard";
    } else {
      alert("Invalid credentials! Try again.");
    }
  };

  return (
    <div className="p-6 bg-white max-w-lg mx-auto rounded-lg shadow-md mt-10">
      <h2 className="text-xl font-bold">Departmental Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Department Email"
          className="border p-2 w-full mt-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter Password"
          className="border p-2 w-full mt-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 mt-2">Login</button>
      </form>
    </div>
  );
};

export default DepartmentLogin;
