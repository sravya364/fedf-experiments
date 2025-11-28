import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import all pages
import HomePage from "./pages/HomePage";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import UploadAadhar from "./pages/UploadAadhar";
import VerifyOTP from "./pages/VerifyOTP";
import Result from "./pages/Result";
import AboutUs from "./pages/AboutUs";

function App() {
  return (
    <Router>
      {/* Global background gradient */}
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
        <Routes>
          {/* Home page with animations */}
          <Route path="/" element={<HomePage />} />

          {/* Simple standalone pages (no navbar or header) */}
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/upload" element={<UploadAadhar />} />
          <Route path="/otp" element={<VerifyOTP />} />
          <Route path="/result" element={<Result />} />
          <Route path="/about" element={<AboutUs />} />

          {/* Optional 404 fallback */}
          <Route
            path="*"
            element={
              <div className="flex justify-center items-center h-screen text-2xl font-semibold text-purple-700">
                404 | Page Not Found
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;