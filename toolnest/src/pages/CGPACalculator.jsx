import { useState } from "react";

function CGPACalculator() {
  const [cgpa, setCgpa] = useState("");

  const percentage =
    cgpa && !isNaN(cgpa)
      ? (parseFloat(cgpa) * 9.5).toFixed(2)
      : "";

  return (
    <div style={{ padding: "30px" }}>
      <h1>CGPA Calculator</h1>

      <input
        type="number"
        placeholder="Enter CGPA"
        value={cgpa}
        onChange={(e) => setCgpa(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginTop: "20px",
        }}
      />

      {percentage && (
        <h2 style={{ marginTop: "20px" }}>
          Percentage: {percentage}%
        </h2>
      )}
    </div>
  );
}

export default CGPACalculator;