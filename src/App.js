import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RegisterComplaint from "./pages/RegisterComplaint";
import ComplaintStatus from "./pages/ComplaintStatus";
import DepartmentLogin from "./pages/DepartmentLogin";

function App() {
  return (
    <Router>
      <Navbar /> {/* ✅ Navbar will appear on all pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterComplaint />} />
        <Route path="/status" element={<ComplaintStatus />} />
        <Route path="/department-login" element={<DepartmentLogin />} />
      </Routes>
    </Router>
  );
}

export default App;
