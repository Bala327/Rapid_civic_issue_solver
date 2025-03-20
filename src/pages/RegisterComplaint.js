import React, { useState } from "react";
import { auth } from "../firebase";
import { RecaptchaVerifier, signInWithPhoneNumber, PhoneAuthProvider, signInWithCredential } from "firebase/auth";
import axios from "axios";

const RegisterComplaint = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [verificationId, setVerificationId] = useState("");
  const [verified, setVerified] = useState(false);
  const [complaint, setComplaint] = useState({
    name: "",
    type: "",
    privacy: "public",
    description: "",
    media: null,
  });

  // ✅ Setup reCAPTCHA
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
        size: "invisible",
        callback: () => console.log("reCAPTCHA verified!"),
        "expired-callback": () => console.log("reCAPTCHA expired. Refresh the page."),
      });
    }
  };

  // ✅ Send OTP
  const sendOtp = async () => {
    if (!phone.startsWith("+")) {
      alert("Enter phone number with country code (e.g., +91XXXXXXXXXX)");
      return;
    }

    setupRecaptcha();
    const appVerifier = window.recaptchaVerifier;

    try {
      const confirmation = await signInWithPhoneNumber(auth, phone, appVerifier);
      setVerificationId(confirmation.verificationId);
      alert("OTP Sent Successfully!");
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert("Failed to send OTP. Check the phone number and Firebase setup.");
    }
  };

  // ✅ Verify OTP
  const verifyOtp = async () => {
    if (!otp) {
      alert("Please enter the OTP sent to your phone.");
      return;
    }

    try {
      if (!verificationId) {
        alert("Session expired. Request a new OTP.");
        return;
      }

      const credential = PhoneAuthProvider.credential(verificationId, otp);
      await signInWithCredential(auth, credential);
      setVerified(true);
      alert("Phone Number Verified Successfully!");
    } catch (error) {
      console.error("OTP Verification Failed:", error);
      alert("Invalid OTP. Please enter the correct OTP.");
    }
  };

  // ✅ AI Categorization Function (Mock Function for Now)
  const categorizeComplaint = (description) => {
    if (description.toLowerCase().includes("road")) return "Road Damage";
    if (description.toLowerCase().includes("garbage")) return "Garbage Collection";
    if (description.toLowerCase().includes("water")) return "Water Supply Issue";
    if (description.toLowerCase().includes("illegal")) return "Illegal Activity";
    return "General Complaint";
  };

  // ✅ Submit Complaint
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
        name: complaint.name,
        phone: phone,
        type: complaint.type,
        privacy: complaint.privacy,
        description: complaint.description,
    };

    try {
        const response = await axios.post("http://localhost:8080/api/complaints", formData);
        console.log("Complaint submitted successfully:", response.data); // ✅ Debugging
        alert(`Complaint Submitted Successfully! Your Complaint ID is: ${response.data.complaintId}`);
    } catch (error) {
        console.error("Error submitting complaint:", error.response ? error.response.data : error.message); // ✅ Debugging
        alert("Failed to submit complaint. Check console for details.");
    }
};

  return (
    <div className="p-6 bg-white max-w-lg mx-auto rounded-lg shadow-md">
      <h2 className="text-xl font-bold">Register Complaint</h2>

      {!verified ? (
        <>
          {/* Phone Number Input */}
          <input type="text" placeholder="Enter Phone Number (e.g., +91XXXXXXXXXX)" className="border p-2 w-full" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <button onClick={sendOtp} className="bg-blue-500 text-white px-4 py-2 mt-2">Send OTP</button>
          <div id="recaptcha-container"></div>
          <input type="text" placeholder="Enter OTP" className="border p-2 w-full mt-2" value={otp} onChange={(e) => setOtp(e.target.value)} />
          <button onClick={verifyOtp} className="bg-green-500 text-white px-4 py-2 mt-2">Verify OTP</button>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <input type="text" placeholder="Full Name" className="border p-2 w-full mt-2" onChange={(e) => setComplaint({ ...complaint, name: e.target.value })} />

          {/* Complaint Description */}
          <textarea placeholder="Describe the issue" className="border p-2 w-full mt-2" onChange={(e) => setComplaint({ ...complaint, description: e.target.value })}></textarea>

          {/* Privacy Selection */}
          <select className="border p-2 w-full mt-2" onChange={(e) => setComplaint({ ...complaint, privacy: e.target.value })}>
            <option value="public">Public Complaint</option>
            <option value="private">Private Complaint</option>
          </select>

          {/* Upload Photo/Video */}
          <input type="file" className="border p-2 w-full mt-2" onChange={(e) => setComplaint({ ...complaint, media: e.target.files[0] })} />

          {/* Submit Complaint */}
          <button type="submit" className="bg-red-500 text-white px-4 py-2 mt-2">Submit Complaint</button>
        </form>
      )}
    </div>
  );
};

export default RegisterComplaint;
