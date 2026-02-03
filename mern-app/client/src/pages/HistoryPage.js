import React from "react";

function HistoryPage() {
  // Placeholder data until backend is connected
  const history = [
    { filename: "Sumathi blood report.pdf", date: "2026-01-29", preview: "Mrs. Sumathi B is a 66-year-old female..." },
    { filename: "Thyroid report.pdf", date: "2026-01-28", preview: "Thyroid profile indicates..." },
  ];

  return (
    <div>
      <h2>History</h2>
      <div className="paper">
        {history.map((item, idx) => (
          <div key={idx} style={{ marginBottom: "12px" }}>
            <strong>{item.filename}</strong> ({item.date})
            <p>{item.preview}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HistoryPage;
