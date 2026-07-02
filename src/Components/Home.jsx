import React from "react";

function Home({ totalStudents }) {
  return (
    <div className="home">

      <h1>🎓 Student Management System</h1>

      <p>
        Manage all your students in one place.
      </p>

      <div className="dashboard">

        <div className="box">
          <h2>{totalStudents}</h2>
          <p>Total Students</p>
        </div>

        <div className="box">
          <h2>React</h2>
          <p>Frontend Project</p>
        </div>

        <div className="box">
          <h2>2026</h2>
          <p>Latest Version</p>
        </div>

      </div>

    </div>
  );
}

export default Home;