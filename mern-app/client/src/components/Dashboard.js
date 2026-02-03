import React from "react";
import { FaHeartbeat, FaBalanceScale, FaUpload } from "react-icons/fa";

function Dashboard() {
  return (
    <div>
      <div className="metrics">
        <div className="metric-card teal">
          <FaHeartbeat size={28} style={{ marginBottom: "10px", color: "#4DB6AC" }} />
          <h4>Medical Summaries</h4>
          <p style={{ fontSize: "2rem" }}>45</p>
        </div>
        <div className="metric-card purple">
          <FaBalanceScale size={28} style={{ marginBottom: "10px", color: "#9575CD" }} />
          <h4>Legal Summaries</h4>
          <p style={{ fontSize: "2rem" }}>32</p>
        </div>
        <div className="metric-card orange">
          <FaUpload size={28} style={{ marginBottom: "10px", color: "#FFB74D" }} />
          <h4>Pending Uploads</h4>
          <p style={{ fontSize: "2rem" }}>7</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
