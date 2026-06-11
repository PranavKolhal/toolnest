import { useState } from "react";

function AttendanceCalculator() {
  const [totalClasses, setTotalClasses] = useState("");
  const [attendedClasses, setAttendedClasses] = useState("");

  const total = Number(totalClasses);
  const attended = Number(attendedClasses);

  let attendance = "";
  let message = "";

  if (total > 0 && attended >= 0) {
    attendance = ((attended / total) * 100).toFixed(2);

    if ((attended / total) >= 0.75) {
      let bunks = 0;

      while (
        attended / (total + bunks + 1) >= 0.75
      ) {
        bunks++;
      }

      message = `✅ You can miss ${bunks} more classes and still stay above 75%.`;
    } else {
      let needed = 0;

      while (
        (attended + needed) / (total + needed) < 0.75
      ) {
        needed++;
      }

      message = `❌ You need to attend ${needed} more classes continuously to reach 75%.`;
    }
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Attendance Calculator</h1>

      <input
        type="number"
        placeholder="Total Classes"
        value={totalClasses}
        onChange={(e) => setTotalClasses(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Attended Classes"
        value={attendedClasses}
        onChange={(e) => setAttendedClasses(e.target.value)}
      />

      {attendance && (
        <>
          <h2>Attendance: {attendance}%</h2>
          <p>{message}</p>
        </>
      )}
    </div>
  );
}

export default AttendanceCalculator;