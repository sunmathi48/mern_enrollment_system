import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Course Enrollment System</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/courses">Course List</Link>
        <Link to="/enroll">Enroll Student</Link>
        <Link to="/students">Student List</Link>
      </div>
    </nav>
  );
}

export default Navbar;