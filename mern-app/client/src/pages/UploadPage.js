import React, { useState } from "react";
import "../styles.css";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5000/summarize", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setSummary(data.summary);
    } catch (error) {
      console.error("Error uploading file:", error);
      setSummary("Error generating summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "auto" }}>
      <h2>Upload Medical Report</h2>
      <form onSubmit={handleSubmit} className="paper">
        <input type="file" onChange={handleFileChange} />
        <button type="submit" style={{ marginTop: "10px" }}>
          Summarize
        </button>
      </form>

      {loading && <p>Summarizing report...</p>}

      {summary && (
        <div className="paper">
          <h3>Summary</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>{summary}</pre>
        </div>
      )}
    </div>
  );
}

export default UploadPage;
