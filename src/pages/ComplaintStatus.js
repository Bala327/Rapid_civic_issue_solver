import React, { useState } from "react";
import axios from "axios";

const ComplaintStatus = () => {
    const [complaintId, setComplaintId] = useState("");
    const [complaint, setComplaint] = useState(null);
    const [error, setError] = useState(null);

    // ✅ Handle View Button Click
    const handleViewComplaint = async () => {
        setComplaint(null);
        setError(null);

        try {
            const response = await axios.get(`http://localhost:8080/api/complaints/track/${complaintId}`);
            setComplaint(response.data); // ✅ Show full complaint details
        } catch (error) {
            console.error("Error fetching complaint:", error);
            setError("Complaint not found. Please check Complaint ID.");
        }
    };

    return (
        <div className="p-6 bg-white max-w-lg mx-auto rounded-lg shadow-md mt-10">
            <h2 className="text-xl font-bold">Track Your Complaint</h2>

            {/* ✅ Input for Complaint ID */}
            <input
                type="text"
                placeholder="Enter Complaint ID"
                className="border p-2 w-full mt-2"
                value={complaintId}
                onChange={(e) => setComplaintId(e.target.value)}
                required
            />

            {/* ✅ View Button */}
            <button onClick={handleViewComplaint} className="bg-blue-500 text-white px-4 py-2 mt-2 w-full">View</button>

            {/* ✅ Show Complaint Details */}
            {complaint && (
                <div className="mt-4 p-4 border rounded bg-gray-100">
                    <h3 className="text-lg font-bold">Complaint Details</h3>
                    <p><strong>Name:</strong> {complaint.name}</p>
                    <p><strong>Phone:</strong> {complaint.phone}</p>
                    <p><strong>Type:</strong> {complaint.type}</p>
                    <p><strong>Privacy:</strong> {complaint.privacy}</p>
                    <p><strong>Description:</strong> {complaint.description}</p>
                    <p><strong>Status:</strong> <span className="text-blue-600 font-bold">{complaint.status}</span></p>

                    {/* ✅ Show Uploaded Media if Exists */}
                    {complaint.mediaUrl && (
                        <div className="mt-2">
                            <p><strong>Uploaded Media:</strong></p>
                            {complaint.mediaUrl.endsWith(".mp4") ? (
                                <video src={`http://localhost:8080/${complaint.mediaUrl}`} controls className="mt-2 w-full"></video>
                            ) : (
                                <img src={`http://localhost:8080/${complaint.mediaUrl}`} alt="Uploaded Media" className="mt-2 w-full"/>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* ✅ Show Error Message */}
            {error && <div className="mt-4 p-4 border rounded bg-red-100 text-red-800">{error}</div>}
        </div>
    );
};

export default ComplaintStatus;
