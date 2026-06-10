import { useState } from "react";

function AttendanceCalculator() {
  const [totalClasses, setTotalClasses] = useState("");
  const [attendedClasses, setAttendedClasses] = useState("");

  let attendance = "";

  if (
    totalClasses &&
    attendedClasses &&
    Number(totalClasses) > 0
  ) {
    attendance = (
      (Number(attendedClasses) / Number(totalClasses)) *
      100
    ).toFixed(2);
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Attendance Calculator</h1>

      <input
        type="number"
        placeholder="Total Classes"
        value={totalClasses}
        onChange={(e) => setTotalClasses(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      />

      <br />

      <input
        type="number"
        placeholder="Attended Classes"
        value={attendedClasses}
        onChange={(e) => setAttendedClasses(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      />

      {attendance && (
        <h2>Your Attendance: {attendance}%</h2>
      )}
    </div>
  );
}

export default AttendanceCalculator;