import React, { useState, useEffect } from "react";
import "./App.css";
import Home from "./Components/Home";
import AddStudent from "./Components/AddStudent";
import StudentList from "./Components/StudentList";

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });

  const [view, setView] = useState("home");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    const newStudent = {
      id: Date.now(),
      ...student,
    };

    setStudents([...students, newStudent]);
    setView("list");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((item) => item.id !== id));
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <nav className="navbar">

        <h2>🎓 Student Manager</h2>

        <div>

          <button onClick={() => setView("home")}>Home</button>

          <button onClick={() => setView("add")}>
            Add Student
          </button>

          <button onClick={() => setView("list")}>
            Students
          </button>

        </div>

      </nav>

      {view === "home" && (
        <Home totalStudents={students.length} />
      )}

      {view === "add" && (
        <AddStudent onAdd={addStudent} />
      )}

      {view === "list" && (
        <>
          <input
            className="search"
            type="text"
            placeholder="Search Student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <StudentList
            students={filteredStudents}
            onDelete={deleteStudent}
          />
        </>
      )}
    </div>
  );
}

export default App;