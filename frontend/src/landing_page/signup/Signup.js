import React, { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: ""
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
      const response = await fetch("http://localhost:3002/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert("Signup successful! You can now login.");
        setFormData({ name: "", email: "", password: "", mobile: "" });
      } else {
        alert(data.message || "Signup failed. Please try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Signup failed. Please check your connection and try again.");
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
          src="https://via.placeholder.com/500x400/387ed1/ffffff?text=Join+Zerodha"
          alt="Signup"
          style={{ width: "100%", borderRadius: "8px" }}
        />
      </div>
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: "32px", marginBottom: "20px", color: "#333" }}>
          Signup now
        </h1>
        <p style={{ color: "#666", marginBottom: "30px" }}>
          Or track your existing application.
        </p>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <input
              type="text"
              placeholder="Your Name"
              name="name"
              value={formData.name}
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
              type="tel"
              placeholder="Your Mobile Number"
              name="mobile"
              value={formData.mobile}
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
            Continue
          </button>
        </form>
        
        <p style={{ color: "#666", textAlign: "center" }}>
          Already have an account? <Link to="/login" style={{ color: "#387ed1" }}>Login here</Link>
        </p>
        
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <p style={{ color: "#666", fontSize: "14px" }}>
            By signing up, you agree to our terms and conditions.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;