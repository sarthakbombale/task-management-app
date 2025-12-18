import axiosInstance from "./axiosInstance";

// Create task (ADMIN)
export const createTask = async (data) => {
  const res = await axiosInstance.post("/tasks/createTask", data);
  return res.data;
};

// Get all tasks (ADMIN)
export const getAllTasks = async () => {
  const res = await axiosInstance.get("/tasks/getAllTasks");
  return res.data;
};

// Get task by ID
export const getTaskById = async (id) => {
  const res = await axiosInstance.get(`/tasks/getTaskById/${id}`);
  return res.data;
};

// Update task (ADMIN)
export const updateTask = async (id, data) => {
  const res = await axiosInstance.put(`/tasks/updateTask/${id}`, data);
  return res.data;
};

// Delete task (ADMIN)
export const deleteTask = async (id) => {
  const res = await axiosInstance.delete(`/tasks/deleteTask/${id}`);
  return res.data;
};

// Completed tasks
export const getCompletedTasks = async () => {
  const res = await axiosInstance.get("/tasks/getCompletdTasks");
  return res.data;
};

// Highest priority tasks
export const getHighestPriorityTasks = async () => {
  const res = await axiosInstance.get("/tasks/getHighestPriorityTasks");
  return res.data;
};

// Completed between dates
export const getTasksCompletedBetween = async (startDate, endDate) => {
  const res = await axiosInstance.get(
    `/tasks/completedBetween?startDate=${startDate}&endDate=${endDate}`
  );
  return res.data;
};
