import React from "react";
import "../styles.css";

function MetricsPanel() {
  return (
    <div className="metrics-panel">
      <div className="metric-card teal">
        <h4>Medical Summaries</h4>
        <p>45</p>
      </div>
      <div className="metric-card purple">
        <h4>Legal Summaries</h4>
        <p>32</p>
      </div>
      <div className="metric-card orange">
        <h4>Pending Uploads</h4>
        <p>7</p>
      </div>
    </div>
  );
}

export default MetricsPanel;
