import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import UploadPage from "./pages/UploadPage";
import HistoryPage from "./pages/HistoryPage";
import "./styles.css";

function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
  <Sidebar />
  <div style={{ marginLeft: "240px", width: "100%" }}>
    <Header />
    <div style={{ padding: "30px" }}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </div>
  </div>
</div>

    </Router>
  );
}

export default App;
