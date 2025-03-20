import React, { useState } from "react";
import axios from "axios";
import { auth } from "../firebase";
import { RecaptchaVerifier, signInWithPhoneNumber, PhoneAuthProvider, signInWithCredential } from "firebase/auth";

const RegisterComplaint = () => {
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [verificationId, setVerificationId] = useState("");
    const [isVerified, setIsVerified] = useState(false);
    const [complaint, setComplaint] = useState({ name: "", type: "", privacy: "", description: "" });
    const [file, setFile] = useState(null); // ✅ File upload state
    const [complaintId, setComplaintId] = useState(null);
    const [error, setError] = useState(null);

    // ✅ Complaint Type Options
    const complaintTypes = [
        "Garbage Issue",
        "Street Light Not Working",
        "Water Supply Problem",
        "Potholes on Road",
        "Illegal Construction",
        "Drainage Blockage",
        "Noise Pollution",
        "Other"
    ];

    // ✅ Handle File Upload
    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    // ✅ Setup reCAPTCHA (Ensures only one instance)
    const setupRecaptcha = () => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
                size: "invisible",
                callback: () => sendOtp(),
                "expired-callback": () => {
                    alert("Recaptcha expired. Please try again.");
                    window.recaptchaVerifier = null;
                }
            });
        }
    };

    // ✅ Send OTP to User's Phone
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
            console.log("OTP Sent Successfully! Verification ID:", confirmation.verificationId);
            alert("OTP Sent Successfully!");
        } catch (error) {
            console.error("Error sending OTP:", error);
            alert("Failed to send OTP. Check phone number & Firebase setup.");
        }
    };

    // ✅ Verify OTP
    const verifyOtp = async () => {
        if (!otp || !verificationId) {
            alert("Please enter the OTP sent to your phone.");
            return;
        }

        try {
            const credential = PhoneAuthProvider.credential(verificationId, otp);
            await signInWithCredential(auth, credential);
            setIsVerified(true);
            alert("Phone Number Verified Successfully!");
        } catch (error) {
            console.error("OTP Verification Failed:", error);
            alert("Invalid OTP. Try again or request a new OTP.");
        }
    };

    // ✅ Submit Complaint
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isVerified) {
            alert("Please verify your phone number before submitting the complaint.");
            return;
        }

        const formData = new FormData();
        formData.append("name", complaint.name);
        formData.append("phone", phone);
        formData.append("type", complaint.type);
        formData.append("privacy", complaint.privacy);
        formData.append("description", complaint.description);
        if (file) {
            formData.append("file", file);
        }

        try {
            const response = await axios.post("http://localhost:8080/api/complaints", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            setComplaintId(response.data.complaintId);
            setError(null);
        } catch (error) {
            console.error("Error submitting complaint:", error.response ? error.response.data : error.message);
            setError("Failed to submit complaint. Please try again.");
        }
    };

    return (
        <div className="p-6 bg-white max-w-lg mx-auto rounded-lg shadow-md mt-10">
            <h2 className="text-xl font-bold">Register a Complaint</h2>

            {/* ✅ Phone Verification */}
            {!isVerified && (
                <>
                    <input
                        type="text"
                        placeholder="Enter Phone Number (with +91)"
                        className="border p-2 w-full mt-2"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />
                    <button onClick={sendOtp} className="bg-blue-500 text-white px-4 py-2 mt-2 w-full">Send OTP</button>
                    <input
                        type="text"
                        placeholder="Enter OTP"
                        className="border p-2 w-full mt-2"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                    />
                    <button onClick={verifyOtp} className="bg-green-500 text-white px-4 py-2 mt-2 w-full">Verify OTP</button>
                    <div id="recaptcha-container"></div>
                </>
            )}

            {/* ✅ Complaint Form (Visible Only After Phone Verification) */}
            {isVerified && (
                <form onSubmit={handleSubmit} encType="multipart/form-data">
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="border p-2 w-full mt-2"
                        value={complaint.name}
                        onChange={(e) => setComplaint({ ...complaint, name: e.target.value })}
                        required
                    />

                    {/* ✅ Complaint Type Dropdown */}
                    <select
                        className="border p-2 w-full mt-2"
                        value={complaint.type}
                        onChange={(e) => setComplaint({ ...complaint, type: e.target.value })}
                        required
                    >
                        <option value="">Select Complaint Type</option>
                        {complaintTypes.map((type, index) => (
                            <option key={index} value={type}>{type}</option>
                        ))}
                    </select>

                    <select
                        className="border p-2 w-full mt-2"
                        value={complaint.privacy}
                        onChange={(e) => setComplaint({ ...complaint, privacy: e.target.value })}
                        required
                    >
                        <option value="">Select Privacy</option>
                        <option value="Public">Public</option>
                        <option value="Private">Private</option>
                    </select>

                    <textarea
                        placeholder="Describe the issue"
                        className="border p-2 w-full mt-2"
                        value={complaint.description}
                        onChange={(e) => setComplaint({ ...complaint, description: e.target.value })}
                        required
                    ></textarea>

                    {/* ✅ Upload Photo/Video */}
                    <input
                        type="file"
                        className="border p-2 w-full mt-2"
                        accept="image/*,video/*"
                        onChange={handleFileChange}
                    />

                    <button type="submit" className="bg-red-500 text-white px-4 py-2 mt-2 w-full">Submit Complaint</button>
                </form>
            )}

            {/* ✅ Show Complaint ID Below Form */}
            {complaintId && (
                <div className="mt-4 p-4 border rounded bg-green-100 text-green-800">
                    <p><strong>Complaint Submitted Successfully!</strong></p>
                    <p>Your Complaint ID: <span className="font-bold">{complaintId}</span></p>
                </div>
            )}

            {/* ✅ Error Message */}
            {error && <div className="mt-4 p-4 border rounded bg-red-100 text-red-800">{error}</div>}
        </div>
    );
};

export default RegisterComplaint;
