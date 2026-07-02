import React from "react";
import StudentCard from "./StudentCard";

function StudentList({ students, onDelete }) {

  return (

    <div className="student-list">

      <h2>Student List</h2>

      <p className="student-count">
        Total Students : {students.length}
      </p>

      {
        students.length === 0 ? (

          <div className="empty-box">

            <h3>No Students Found 😔</h3>

            <p>
              Click on <b>Add Student</b> to create a new record.
            </p>

          </div>

        ) : (

          <div className="student-grid">

            {students.map((student) => (

              <StudentCard
                key={student.id}
                student={student}
                onDelete={onDelete}
              />

            ))}

          </div>

        )
      }

    </div>

  );
}

export default StudentList;