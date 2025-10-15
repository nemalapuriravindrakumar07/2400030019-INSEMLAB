import React, { useState } from "react";

function AttendanceTracker() {
  const [students, setStudents] = useState([
    { name: "Alice", present: false },
    { name: "Bob", present: false },
    { name: "Charlie", present: false },
  ]);

  const toggleAttendance = (index) => {
    const updatedStudents = [...students];
    updatedStudents[index].present = !updatedStudents[index].present;
    setStudents(updatedStudents);
  };

  const presentCount = students.filter((s) => s.present).length;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Attendance Tracker</h2>
      <ul>
        {students.map((student, index) => (
          <li key={index}>
            <label>
              <input
                type="checkbox"
                checked={student.present}
                onChange={() => toggleAttendance(index)}
              />
              {student.name}
            </label>
          </li>
        ))}
      </ul>
      <h3>Total Present: {presentCount}</h3>
    </div>
  );
}

export default AttendanceTracker;
