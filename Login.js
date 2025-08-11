import React, { useState } from "react";
import axios from "axios";

const Login = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [roll, setRoll] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [otpToken, setOtpToken] = useState("");

  const sendOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/send-otp", { email, roll });
      setOtpToken(res.data.token);
      setStep(2);
    } catch (err) {
      alert("Failed to send OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", { token: otpToken, otp });
      setToken(res.data.token);
      localStorage.setItem("token", res.data.token);
    } catch (err) {
      alert("OTP verification failed");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Login to NITR Job Portal</h2>
      {step === 1 ? (
        <>
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input placeholder="Roll Number" value={roll} onChange={(e) => setRoll(e.target.value)} />
          <button onClick={sendOtp}>Send OTP</button>
        </>
      ) : (
        <>
          <input placeholder="Enter OTP (mock: 123456)" value={otp} onChange={(e) => setOtp(e.target.value)} />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}
    </div>
  );
};

export default Login;
