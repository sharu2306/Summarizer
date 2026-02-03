import React from "react";
import { FaBell, FaSignOutAlt } from "react-icons/fa";

function Header() {
  const now = new Date().toLocaleString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

  return (
    <div className="header">
      <h3>Dashboard</h3>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <p>{now} IST</p>
        <FaBell style={{ cursor: "pointer" }} />
        <FaSignOutAlt style={{ cursor: "pointer" }} />
      </div>
    </div>
  );
}

export default Header;
