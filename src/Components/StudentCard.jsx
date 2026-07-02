import React from "react";

function StudentCard({ student, onDelete }) {
  return (
    <div className="student-card">

      <div className="student-header">
        <div className="student-avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>

        <h3>{student.name}</h3>
      </div>

      <div className="student-details">
        <p>
          <strong>Email:</strong> {student.email}
        </p>

        <p>
          <strong>Phone:</strong> {student.phone}
        </p>

        <p>
          <strong>Course:</strong> {student.course}
        </p>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(student.id)}
      >
        🗑 Delete
      </button>

    </div>
  );
}

export default StudentCard;