import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RegisterComplaint from "./pages/RegisterComplaint";
import ComplaintStatus from "./pages/ComplaintStatus";
import DepartmentLogin from "./pages/DepartmentLogin";
import DepartmentDashboard from "./pages/DepartmentDashboard"; // ✅ Import Dashboard

function App() {
  const [department, setDepartment] = useState(null); // ✅ Fix: Define department state

  return (
    <Router>
      <Navbar /> {/* ✅ Navbar will appear on all pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterComplaint />} />
        <Route path="/status" element={<ComplaintStatus />} />
        <Route path="/department-login" element={<DepartmentLogin setDepartment={setDepartment} />} />
        
        {/* ✅ Fix: Show dashboard only if department is logged in */}
        {department && <Route path="/dashboard" element={<DepartmentDashboard department={department} />} />}
      </Routes>
    </Router>
  );
}

export default App;
