import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch("http://localhost:3002/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert("Login successful! Redirecting to dashboard...");
        // Open dashboard in new tab
        window.open("http://localhost:3001", "_blank");
        setFormData({ email: "", password: "" });
      } else {
        alert(data.message || "Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please check your connection and try again.");
    }
  };

  return (
    <div style={{ 
      maxWidth: "1200px", 
      margin: "0 auto", 
      padding: "50px 20px",
      display: "flex",
      gap: "50px",
      alignItems: "center"
    }}>
      <div style={{ flex: 1 }}>
        <img
          src="https://via.placeholder.com/500x400/387ed1/ffffff?text=Welcome+Back"
          alt="Login"
          style={{ width: "100%", borderRadius: "8px" }}
        />
      </div>
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: "32px", marginBottom: "20px", color: "#333" }}>
          Login to Zerodha
        </h1>
        <p style={{ color: "#666", marginBottom: "30px" }}>
          Get access to your trading dashboard.
        </p>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <input
              type="email"
              placeholder="Your Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "16px",
                boxSizing: "border-box"
              }}
            />
          </div>
          
          <div style={{ marginBottom: "20px" }}>
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "16px",
                boxSizing: "border-box"
              }}
            />
          </div>
          
          <button 
            type="submit" 
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#387ed1",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              marginBottom: "20px"
            }}
          >
            Login
          </button>
        </form>
        
        <p style={{ color: "#666", textAlign: "center" }}>
          Don't have an account? <Link to="/signup" style={{ color: "#387ed1" }}>Sign up here</Link>
        </p>
        
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <Link 
            to="/" 
            style={{
              color: "#387ed1",
              textDecoration: "none",
              border: "1px solid #387ed1",
              padding: "8px 16px",
              borderRadius: "4px"
            }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
