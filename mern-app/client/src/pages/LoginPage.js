import React from "react";

function LoginPage() {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <div className="paper" style={{ width: "300px" }}>
        <h2>Login</h2>
        <input type="email" placeholder="Email" style={{ width: "100%", marginBottom: "10px", padding: "8px" }} />
        <input type="password" placeholder="Password" style={{ width: "100%", marginBottom: "10px", padding: "8px" }} />
        <button style={{ width: "100%", backgroundColor: "#4DB6AC", color: "#fff" }}>Login</button>
      </div>
    </div>
  );
}

export default LoginPage;
