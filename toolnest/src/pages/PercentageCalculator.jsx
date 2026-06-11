import { useState } from "react";

function PercentageCalculator() {
  const [obtained, setObtained] = useState("");
  const [total, setTotal] = useState("");

  let result = "";

  if (
    obtained &&
    total &&
    Number(total) > 0
  ) {
    result = (
      (Number(obtained) / Number(total)) *
      100
    ).toFixed(2);
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Percentage Calculator</h1>

      <input
        type="number"
        placeholder="Obtained Marks"
        value={obtained}
        onChange={(e) => setObtained(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Total Marks"
        value={total}
        onChange={(e) => setTotal(e.target.value)}
      />

      {result && (
        <h2>
          Percentage: {result}%
        </h2>
      )}
    </div>
  );
}

export default PercentageCalculator;