import React from "react";

function CourseList() {
  const courses = [
  {
    name: "Industrial Automation",
    code: "IA101",
    seats: 60,
  },
  {
    name: "5G Wireless Standard Design",
    code: "5G102",
    seats: 50,
  },
  {
    name: "Power System Analysis",
    code: "PSA103",
    seats: 55,
  },
  {
    name: "Network Theory",
    code: "NT104",
    seats: 60,
  },
  {
    name: "Analog and Digital Communications II",
    code: "ADC105",
    seats: 45,
  },
  {
    name: "Passive Microwave Circuits",
    code: "PMC106",
    seats: 40,
  },
];
  return (
    <div className="page">
      <h1>Course List</h1>

      <table>
        <thead>
          <tr>
            <th>Course Name</th>
            <th>Course Code</th>
            <th>Seats</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course, index) => (
            <tr key={index}>
              <td>{course.name}</td>
              <td>{course.code}</td>
              <td>{course.seats}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CourseList;