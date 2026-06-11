import { useState } from "react";

function SGPACalculator() {
  const [grades, setGrades] = useState(["", "", "", "", ""]);
  const [sgpa, setSgpa] = useState(null);

  const calculateSGPA = () => {
    const numbers = grades.map(Number);

    const total = numbers.reduce(
      (sum, value) => sum + value,
      0
    );

    const result = total / numbers.length;

    setSgpa(result.toFixed(2));
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        background: "white",
        padding: "30px",
        borderRadius: "16px",
        boxShadow:
          "0 10px 25px rgba(0,0,0,0.08)",
      }}
    >
      <h1>SGPA Calculator</h1>

      <p>
        Enter grade points of your subjects.
      </p>

      {grades.map((grade, index) => (
        <div
          key={index}
          style={{ marginBottom: "15px" }}
        >
          <input
            type="number"
            placeholder={`Subject ${index + 1} Grade Point`}
            value={grade}
            onChange={(e) => {
              const updated = [...grades];
              updated[index] = e.target.value;
              setGrades(updated);
            }}
            style={{
              width: "100%",
              padding: "12px",
              border: "1px solid #ddd",
              borderRadius: "8px",
            }}
          />
        </div>
      ))}

      <button
        onClick={calculateSGPA}
        style={{
          padding: "12px 24px",
          border: "none",
          borderRadius: "8px",
          background: "#4f46e5",
          color: "white",
          cursor: "pointer",
        }}
      >
        Calculate SGPA
      </button>

      {sgpa && (
        <h2 style={{ marginTop: "20px" }}>
          Your SGPA: {sgpa}
        </h2>
      )}
    </div>
  );
}

export default SGPACalculator;