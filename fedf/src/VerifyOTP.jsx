import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const VerifyOTP = () => {
  const [otp, setOtp] = useState("");
  const [sentOTP, setSentOTP] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const generated = Math.floor(1000 + Math.random() * 9000).toString();
    setSentOTP(generated);
    setMessage(`OTP sent to your registered mobile: ${generated}`); // <-- fixed
  }, []);

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp === sentOTP) {
      alert("OTP Verified Successfully!");
      navigate("/result");
    } else {
      alert("Invalid OTP!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-200 to-pink-100">
      <form
        onSubmit={handleVerify}
        className="bg-white p-8 rounded-2xl shadow-lg w-96 text-center"
      >
        <h2 className="text-2xl font-bold text-purple-700 mb-6">
          🔒 OTP Verification
        </h2>
        <p className="text-green-600 text-sm mb-3">{message}</p>
        <input
          type="text"
          placeholder="Enter OTP"
          className="border p-2 w-full mb-4 rounded text-center tracking-widest"
          onChange={(e) => setOtp(e.target.value)}
          maxLength={4}
          required
        />
        <button className="bg-purple-600 text-white w-full py-2 rounded hover:bg-purple-700 transition">
          Verify OTP
        </button>
      </form>
    </div>
  );
};

export default VerifyOTP;
