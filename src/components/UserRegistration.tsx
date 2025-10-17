import { useState } from "react";

interface UserRegistrationProps {
  onRegister: (data: any) => void;
}

const UserRegistration = (props: UserRegistrationProps) => {
  const { onRegister } = props;
  const [user, setUser] = useState({
    userName: "",
    email: "",
    message: "",
    phoneNumber: "",
  });

  // OTP related states
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Send OTP function (mock implementation for demo)
  const sendOtp = async () => {
    if (!user.phoneNumber) {
      alert("Please enter your phone number.");
      return;
    }

    setLoading(true);
    
    // Mock API call - replace with your actual OTP service
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, always succeed
      setIsOtpSent(true);
      alert(`OTP sent to ${user.phoneNumber}!\n\nFor demo: Use OTP "123456"`);
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert("Error sending OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP function (mock implementation for demo)
  const verifyOtp = async () => {
    if (!otp) {
      alert("Please enter the OTP.");
      return;
    }

    setLoading(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, accept "123456" as valid OTP
      if (otp === "123456") {
        setIsVerified(true);
        alert("Phone number verified successfully!");
      } else {
        alert("Invalid OTP. Please try again.\n\nFor demo: Use OTP '123456'");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      alert("Error verifying OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!isVerified) {
      alert("Please verify your phone number before registering.");
      return;
    }
    
    onRegister(user);
    alert("Registration successful!");
  };

  const onUserNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUser((prev) => ({
      ...prev,
      userName: event.target.value,
    }));
  };

  const onEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUser((prev) => ({
      ...prev,
      email: event.target.value,
    }));
  };

  const onPhoneNumberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUser((prev) => ({
      ...prev,
      phoneNumber: event.target.value,
    }));
  };

  const onMessageChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setUser((prev) => ({
      ...prev,
      message: event.target.value,
    }));
  };

  const clearForm = () => {
    setUser({
      userName: "",
      email: "",
      message: "",
      phoneNumber: "",
    });
    onRegister({
      userName: "",
      email: "",
      message: "",
      phoneNumber: "",
    });
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        width: "100%",
        margin: "0 auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        fontFamily: "Arial, sans-serif",
        minHeight: "50vh",
        height: "auto",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2>User Registration Form</h2>

      <form style={{ width: "100%" }} onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={user.userName}
            onChange={onUserNameChange}
            style={{
              width: "100%",
              padding: "8px",
              margin: "8px 0",
              boxSizing: "border-box",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginBottom: "16px",
            }}
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={user.email}
            onChange={onEmailChange}
            style={{
              width: "100%",
              padding: "8px",
              margin: "8px 0",
              boxSizing: "border-box",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginBottom: "16px",
            }}
          />
        </div>
        <div>
          <label htmlFor="phoneNumber">Phone Number:</label>
          <input
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            value={user.phoneNumber}
            onChange={onPhoneNumberChange}
            style={{
              width: "100%",
              padding: "8px",
              margin: "8px 0",
              boxSizing: "border-box",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginBottom: "8px",
            }}
          />
          
          {/* OTP Verification Section */}
          <div style={{ marginBottom: "16px" }}>
            {!isOtpSent ? (
              <button
                type="button"
                onClick={sendOtp}
                disabled={!user.phoneNumber || loading}
                style={{
                  padding: "8px 16px",
                  backgroundColor: loading ? "#ccc" : "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: loading || !user.phoneNumber ? "not-allowed" : "pointer",
                  fontSize: "14px",
                }}
              >
                {loading ? "Sending..." : "Send OTP"}
              </button>
            ) : (
              <div>
                <label htmlFor="otp">Enter OTP:</label>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <input
                    type="text"
                    id="otp"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter 6-digit OTP"
                    maxLength={6}
                    style={{
                      padding: "8px",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                      flex: 1,
                    }}
                  />
                  <button
                    type="button"
                    onClick={verifyOtp}
                    disabled={!otp || loading}
                    style={{
                      padding: "8px 16px",
                      backgroundColor: loading ? "#ccc" : isVerified ? "#28a745" : "#007bff",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: loading || !otp ? "not-allowed" : "pointer",
                      fontSize: "14px",
                    }}
                  >
                    {loading ? "Verifying..." : isVerified ? "Verified ✓" : "Verify"}
                  </button>
                </div>
                {isVerified && (
                  <p style={{ color: "#28a745", fontSize: "14px", margin: "4px 0" }}>
                    ✓ Phone number verified successfully!
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setIsOtpSent(false);
                    setOtp("");
                    setIsVerified(false);
                  }}
                  style={{
                    marginTop: "8px",
                    padding: "6px 12px",
                    backgroundColor: "transparent",
                    color: "#007bff",
                    border: "1px solid #007bff",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  Resend OTP
                </button>
              </div>
            )}
          </div>
          
          <label htmlFor="message">Message:</label>
          <textarea
            id="message"
            name="message"
            value={user.message}
            onChange={onMessageChange}
            rows={4}
            style={{
              width: "100%",
              padding: "8px",
              margin: "8px 0",
              boxSizing: "border-box",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginBottom: "16px",
            }}
          />
        </div>

        <div
          style={{
            marginBottom: "16px",
            display: "flex",
            gap: "10px",
            justifyContent: "end",
          }}
        >
          <button
            type="button"
            onClick={clearForm}
            style={{
              padding: "10px",
              cursor: "pointer",
              backgroundColor: "#ffffff",
              border: "1px solid #ccc",
              borderRadius: "4px",
              height: "40px",
            }}
          >
            Clear
          </button>
          <button
            type="submit"
            style={{
              padding: "10px",
              height: "40px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserRegistration;