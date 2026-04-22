import React, { useState, useEffect } from "react";
import { createSchedule, updateSchedule } from "../api";

function ScheduleForm({ editing, setEditing, refresh }) {
  const [form, setForm] = useState({
    time: "",
    teacher: "",
    subject: "",
    room: "",
    group: ""
  });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editing) {
      updateSchedule(editing.id, form).then(() => {
        setEditing(null);
        refresh();
      });
    } else {
      createSchedule(form).then(refresh);
    }

    setForm({
      time: "",
      teacher: "",
      subject: "",
      room: "",
      group: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{
      background: "#fff",
      padding: "15px",
      borderRadius: "10px",
      color: "#000"
    }}>
      <input name="time" placeholder="Time" onChange={handleChange} value={form.time} />
      <input name="teacher" placeholder="Teacher" onChange={handleChange} value={form.teacher} />
      <input name="subject" placeholder="Subject" onChange={handleChange} value={form.subject} />
      <input name="room" placeholder="Room" onChange={handleChange} value={form.room} />
      <input name="group" placeholder="Group" onChange={handleChange} value={form.group} />

      <button type="submit">
        {editing ? "Update" : "Add"}
      </button>

      {editing && (
        <button onClick={() => setEditing(null)}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default ScheduleForm;