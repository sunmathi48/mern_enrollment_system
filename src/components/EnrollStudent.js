import React, { useState } from "react";
import axios from "axios";

function EnrollStudent({ courses }) {
  const [student, setStudent] = useState({
    name: "",
    rollNo: "",
    department: "",
    course: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/students",
        student
      );

      alert("Student Enrolled Successfully!");

      setStudent({
        name: "",
        rollNo: "",
        department: "",
        course: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error enrolling student");
    }
  };

  return (
    <div className="page">
      <h1>Enroll Student</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="rollNo"
          placeholder="Roll No"
          value={student.rollNo}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={student.department}
          onChange={handleChange}
          required
        />

        <select
          name="course"
          value={student.course}
          onChange={handleChange}
          required
        >
          <option value="">Select Course</option>

          {courses.map((course, index) => (
            <option key={index} value={course.name}>
              {course.name}
            </option>
          ))}
        </select>

        <button type="submit">Enroll</button>
      </form>
    </div>
  );
}

export default EnrollStudent;