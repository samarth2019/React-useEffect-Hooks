
import React, { useState } from "react";
import axios from "axios";

interface OtpPhoneVerificationProps {
  phoneNumber: string;
  onVerified: () => void;
}

const OtpPhoneVerification: React.FC<OtpPhoneVerificationProps> = ({
  phoneNumber,
  onVerified,
}) => {
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  // Send OTP
  const sendOtp = async () => {
    if (!phoneNumber) {
      alert("Enter phone number first.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("https://your-backend.com/api/send-otp", {
        phoneNumber,
      });

      if (response.data.success) {
        setIsOtpSent(true);
        alert("OTP sent successfully!");
      } else {
        alert("Failed to send OTP. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Error sending OTP.");
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const verifyOtp = async () => {
    if (!otp) {
      alert("Enter OTP");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("https://your-backend.com/api/verify-otp", {
        phoneNumber,
        otp,
      });

      if (response.data.verified) {
        setVerified(true);
        alert("✅ Phone verified!");
        onVerified(); // Inform parent component
      } else {
        alert("Invalid OTP, please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Error verifying OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: "12px" }}>
      {!isOtpSent && (
        <button
          onClick={sendOtp}
          disabled={loading}
          style={buttonStyle}
          type="button"
        >
          {loading ? "Sending..." : "Send OTP"}
        </button>
      )}

      {isOtpSent && !verified && (
        <div style={{ marginTop: "8px" }}>
          <label>Enter OTP:</label>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={inputStyle}
          />
          <button
            onClick={verifyOtp}
            disabled={loading}
            style={buttonStyle}
            type="button"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </div>
      )}

      {verified && (
        <p style={{ color: "green", fontWeight: "bold", marginTop: "8px" }}>
          ✅ Verified
        </p>
      )}
    </div>
  );
};

// Styling
const buttonStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "8px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  margin: "8px 0",
  borderRadius: "4px",
  border: "1px solid #ccc",
};

export default OtpPhoneVerification;
