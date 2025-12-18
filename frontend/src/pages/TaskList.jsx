import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axiosInstance
      .get("/tasks/getAllTasks")
      .then((res) => setTasks(res.data.taks))
      .catch(() => alert("❌ Cannot fetch tasks (admin required)"));
  }, []);

  return (
    <div>
      <h3>Task List</h3>

      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.status}</td>
              <td>{t.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskList;
