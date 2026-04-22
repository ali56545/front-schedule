import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ScheduleList() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/schedule")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      padding: "30px",
      background: "linear-gradient(135deg,#667eea,#764ba2)"
    }}>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px"
      }}>
        <h1 style={{ color: "white" }}>📅 Schedule</h1>

        <button
          onClick={() => navigate("/admin")}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer"
          }}
        >
          ⚙ Admin
        </button>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px"
      }}>

        {data.map(item => (
          <div key={item.id} style={{
            background: "white",
            padding: "15px",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}>
            <h3>{item.subject}</h3>
            <p>{item.teacher}</p>
            <p>{item.room}</p>
            <p>{item.group}</p>
            <p>{item.time}</p>
          </div>
        ))}

      </div>
    </div>
  );
}