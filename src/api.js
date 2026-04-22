const URL = "http://localhost:8080/api/schedule";

export const getSchedules = async () => {
  const res = await fetch(URL);
  return res.json();
};

export const createSchedule = async (data) => {
  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteSchedule = async (id) => {
  await fetch(`${URL}/${id}`, { method: "DELETE" });
};