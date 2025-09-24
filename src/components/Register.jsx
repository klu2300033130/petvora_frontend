import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:8081/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      if (response.ok) {
        setSuccess("✅ Registration successful! Redirecting to login...");
        setTimeout(() => navigate("/login"), 1500); // redirect after 1.5 sec
      } else {
        const data = await response.json();
        setError(data.message || "❌ Registration failed. Try again.");
      }
    } catch (err) {
      setError("⚠️ Server not reachable. Check backend connection.");
      console.error("Fetch error:", err);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#242424",
      color: "white"
    }}>
      <form onSubmit={handleRegister} style={{
        backgroundColor: "#2a2a2a",
        padding: "30px",
        borderRadius: "10px",
        width: "350px",
        textAlign: "center"
      }}>
        <h2>Register</h2>
        
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{ width: "90%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "none" }}
        />
        
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "90%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "none" }}
        />
        
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "90%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "none" }}
        />
        
        <button type="submit" style={{
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#ff6f61",
          color: "white",
          cursor: "pointer",
          marginTop: "10px"
        }}>
          Register
        </button>

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        {success && <p style={{ color: "lightgreen", marginTop: "10px" }}>{success}</p>}
      </form>
    </div>
  );
}
