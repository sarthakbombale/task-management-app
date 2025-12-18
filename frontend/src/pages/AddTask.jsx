import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

const AddTask = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axiosInstance.post("/tasks/createTask", form);
      alert("✅ Task created successfully");
      setForm({ title: "", description: "", priority: "Medium", status: "Pending" });
    } catch (err) {
      console.error(err);
      alert("❌ Task create failed (check admin / token)");
    }
  };

  return (
    <div>
      <h3>Add Task</h3>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          name="title"
          placeholder="Task title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          className="form-control mb-2"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <select
          className="form-control mb-2"
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>

        <button className="btn btn-success">Create Task</button>
      </form>
    </div>
  );
};

export default AddTask;
