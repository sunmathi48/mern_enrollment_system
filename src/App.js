import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import CourseList from "./components/CourseList";
import StudentList from "./components/StudentList";
import EnrollStudent from "./components/EnrollStudent";

import "./App.css";

function App() {
  // courses data
  const courses = [
    { name: "Industrial Automation", code: "IA101", seats: 60 },
    { name: "5G Wireless Standard Design", code: "5G102", seats: 50 },
    { name: "Power System Analysis", code: "PSA103", seats: 55 },
    { name: "Network Theory", code: "NT104", seats: 60 },
    { name: "Analog and Digital Communications II", code: "ADC105", seats: 45 },
    { name: "Passive Microwave Circuits", code: "PMC106", seats: 40 },
  ];

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Courses */}
        <Route path="/courses" element={<CourseList />} />

        {/* Enroll Student */}
        <Route
          path="/enroll"
          element={<EnrollStudent courses={courses} />}
        />

        {/* Students List */}
        <Route path="/students" element={<StudentList />} />

        {/* 🔥 FIX: fallback route (important) */}
        <Route path="*" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;