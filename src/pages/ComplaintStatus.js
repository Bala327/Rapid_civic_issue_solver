import React, { useEffect, useState } from "react";
import axios from "axios";

const ComplaintStatus = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/complaints")
      .then(response => setComplaints(response.data))
      .catch(error => console.error("Error fetching complaints:", error));
  }, []);

  return (
    <div className="p-6 bg-white max-w-lg mx-auto rounded-lg shadow-md mt-10">
      <h2 className="text-xl font-bold">Complaint Status</h2>
      <ul>
        {complaints.map((complaint) => (
          <li key={complaint.id} className="border-b p-2">
            <p><strong>Type:</strong> {complaint.type}</p>
            <p><strong>Description:</strong> {complaint.description}</p>
            <p><strong>Status:</strong> {complaint.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ComplaintStatus;
