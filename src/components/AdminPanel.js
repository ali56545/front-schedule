import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminPanel() {
  const navigate = useNavigate();

  const [schedule, setSchedule] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    time: "",
    teacher: "",
    subject: "",
    room: "",
    group: ""
  });

  // 🎨 INPUT STYLE FIXED
  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    marginBottom: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "14px",
    transition: "0.2s",
    boxSizing: "border-box" // 🔥 FIX ВАЖНЫЙ
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#667eea",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  };

  useEffect(() => {
    const isAdmin = localStorage.getItem("admin") === "true";

    if (!isAdmin) {
      navigate("/login", { replace: true });
      return;
    }

    loadData();
  }, []);

  const loadData = async () => {
    const res = await fetch("http://localhost:8080/api/schedule");
    const data = await res.json();
    setSchedule(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await fetch(`http://localhost:8080/api/schedule/${editingId}`, {
        method: "DELETE"
      });
    }

    await fetch("http://localhost:8080/api/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm({
      time: "",
      teacher: "",
      subject: "",
      room: "",
      group: ""
    });

    setEditingId(null);
    loadData();
  };

  const remove = async (id) => {
    await fetch(`http://localhost:8080/api/schedule/${id}`, {
      method: "DELETE"
    });
    loadData();
  };

  const edit = (item) => {
    setForm(item);
    setEditingId(item.id);
  };

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/", { replace: true });
  };

  return (
    <div style={{
      padding: "30px",
      minHeight: "100vh",
      background: "linear-gradient(135deg,#667eea,#764ba2)"
    }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        color: "white"
      }}>
        <h1>Admin Panel</h1>

        <button
          onClick={logout}
          style={{
            background: "rgba(255,255,255,0.15)",
            color: "white",
            border: "1px solid rgba(255,255,255,0.4)",
            padding: "10px 18px",
            borderRadius: "10px",
            cursor: "pointer",
            backdropFilter: "blur(8px)"
          }}
        >
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 2fr",
        gap: "20px",
        marginTop: "20px",
        alignItems: "start"
      }}>

        {/* FORM */}
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxSizing: "border-box", // 🔥 FIX
          overflow: "hidden"
        }}>
          <form onSubmit={submit}>

            <input
              name="time"
              placeholder="Time"
              value={form.time}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              name="teacher"
              placeholder="Teacher"
              value={form.teacher}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              name="room"
              placeholder="Room"
              value={form.room}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              name="group"
              placeholder="Group"
              value={form.group}
              onChange={handleChange}
              style={inputStyle}
            />

            <button type="submit" style={buttonStyle}>
              {editingId ? "Update" : "Add"}
            </button>

          </form>
        </div>

        {/* LIST */}
        <div>
          {schedule.map(item => (
            <div key={item.id} style={{
              background: "white",
              marginBottom: "10px",
              padding: "15px",
              borderRadius: "10px"
            }}>
              <h3>{item.subject}</h3>
              <p>{item.teacher}</p>
              <p>{item.room}</p>
              <p>{item.group}</p>
              <p>{item.time}</p>

              <button onClick={() => edit(item)}>Edit</button>
              <button onClick={() => remove(item.id)}>Delete</button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}