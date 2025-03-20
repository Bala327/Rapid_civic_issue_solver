import React, { useState, useEffect } from "react";
import axios from "axios";

const DepartmentDashboard = ({ department }) => {
    const [complaints, setComplaints] = useState([]);
    const [error, setError] = useState(null);

    // ✅ Fetch complaints for the logged-in department
    useEffect(() => {
        axios.get(`http://localhost:8080/api/departments/${department}/complaints`)
            .then(response => setComplaints(response.data))
            .catch(error => setError("Error fetching complaints."));
    }, [department]);

    // ✅ Update Complaint Status
    const updateStatus = async (complaintId, newStatus) => {
        try {
            await axios.put(`http://localhost:8080/api/departments/update-status/${complaintId}`, null, {
                params: { status: newStatus }
            });

            // ✅ Refresh complaints list
            setComplaints(prev =>
                prev.map(complaint => (complaint.id === complaintId ? { ...complaint, status: newStatus } : complaint))
            );
        } catch (error) {
            setError("Failed to update complaint status.");
        }
    };

    return (
        <div className="p-6 bg-white max-w-2xl mx-auto rounded-lg shadow-md mt-10">
            <h2 className="text-xl font-bold">{department} Department Dashboard</h2>

            {error && <div className="text-red-600">{error}</div>}

            {complaints.length === 0 ? <p>No complaints available</p> : (
                <ul>
                    {complaints.map(complaint => (
                        <li key={complaint.id} className="border p-2 mt-2">
                            <p><strong>Issue:</strong> {complaint.description}</p>
                            <p><strong>Status:</strong> <span className="font-bold">{complaint.status}</span></p>
                            
                            {/* ✅ Status Change Buttons */}
                            <div className="mt-2">
                                <button onClick={() => updateStatus(complaint.id, "In Progress")} className="bg-yellow-500 text-white px-3 py-1 mx-1">In Progress</button>
                                <button onClick={() => updateStatus(complaint.id, "Resolved")} className="bg-green-500 text-white px-3 py-1 mx-1">Resolved</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default DepartmentDashboard;
