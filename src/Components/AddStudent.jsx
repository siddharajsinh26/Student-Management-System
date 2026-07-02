import React, { useState } from "react";

function AddStudent({ onAdd }) {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !student.name ||
      !student.email ||
      !student.phone ||
      !student.course
    ) {
      alert("Fill all fields");
      return;
    }

    onAdd(student);

    setStudent({
      name: "",
      email: "",
      phone: "",
      course: "",
    });
  };

  return (
    <div className="form-container">

      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={student.phone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={student.course}
          onChange={handleChange}
        />

        <button>Add Student</button>

      </form>

    </div>
  );
}

export default AddStudent;