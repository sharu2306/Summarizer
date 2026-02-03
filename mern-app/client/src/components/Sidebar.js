import React from "react";
import { Link } from "react-router-dom";
import { FaTachometerAlt, FaFileMedical, FaHistory } from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Summarizer AI</h2>
      <nav>
        <Link to="/">
          <FaTachometerAlt style={{ marginRight: "8px" }} /> Dashboard
        </Link>
        <Link to="/upload">
          <FaFileMedical style={{ marginRight: "8px" }} /> Upload Medical Report
        </Link>
        <Link to="/history">
          <FaHistory style={{ marginRight: "8px" }} /> History
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;
