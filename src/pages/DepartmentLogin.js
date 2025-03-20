import React, { useState } from "react";
import axios from "axios";
import DepartmentDashboard from "./DepartmentDashboard";

const DepartmentLogin = () => {
    const [departmentId, setDepartmentId] = useState("");
    const [password, setPassword] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [error, setError] = useState(null);
    const [departmentName, setDepartmentName] = useState("");

    const departments = [
        { id: "D001", name: "Sanitation" },
        { id: "D002", name: "Water Supply" },
        { id: "D003", name: "Electricity" },
        { id: "D004", name: "Roads & Transport" },
        { id: "D005", name: "Police" },
    ];

    const handleLogin = async () => {
        setError(null);

        try {
            const response = await axios.post("http://localhost:8080/api/departments/login", null, {
                params: { departmentId, password }
            });

            setIsLoggedIn(true);
            setDepartmentName(response.data.department);
        } catch (error) {
            setError(error.response?.data?.error || "Failed to login");
        }
    };

    if (isLoggedIn) {
        return <DepartmentDashboard department={departmentName} />;
    }

    return (
        <div className="p-6 bg-white max-w-lg mx-auto rounded-lg shadow-md mt-10">
            <h2 className="text-xl font-bold">Department Login</h2>

            <select
                className="border p-2 w-full mt-2"
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
            >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
            </select>

            <input
                type="password"
                placeholder="Enter Password"
                className="border p-2 w-full mt-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <button onClick={handleLogin} className="bg-blue-500 text-white px-4 py-2 mt-2 w-full">Login</button>

            {error && <div className="mt-4 p-4 border rounded bg-red-100 text-red-800">{error}</div>}
        </div>
    );
};

export default DepartmentLogin;
