import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  // ✅ fixed values (NO WARNING NOW)
  const [total] = useState(64);
  const [courses] = useState(6);

  // ✅ dynamic value
  const [enrolled, setEnrolled] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    fetchEnrolled();
  }, []);

  // 🔥 fetch enrolled students from backend
  const fetchEnrolled = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/students/count");
      const data = await res.json();
      setEnrolled(data.count);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>📊 Dashboard</h1>

      <div style={styles.container}>
        {/* Total Students */}
        <div style={{ ...styles.card, background: "#e3f2fd" }}>
          <h2>{total}</h2>
          <p>Total Students</p>
        </div>

        {/* Courses */}
        <div style={{ ...styles.card, background: "#fff3e0" }}>
          <h2>{courses}</h2>
          <p>Total Courses</p>
        </div>

        {/* Enrolled Students (CLICKABLE) */}
        <div
          style={{ ...styles.card, background: "#e8f5e9", cursor: "pointer" }}
          onClick={() => navigate("/students")}
        >
          <h2>{enrolled}</h2>
          <p>Enrolled Students (Click)</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    textAlign: "center",
    fontFamily: "Arial",
  },
  title: {
    marginBottom: "20px",
  },
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  card: {
    width: "220px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    transition: "0.3s",
  },
};

export default Dashboard;