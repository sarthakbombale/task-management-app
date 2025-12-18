import axiosInstance from "./axiosInstance";

// Assign task to user (ADMIN)
export const assignTask = async (data) => {
  const res = await axiosInstance.post("/assign/assignTask", data);
  return res.data;
};

// Get all assigned tasks
export const getTasksByUsers = async () => {
  const res = await axiosInstance.get("/assign/getTaskByUsers");
  return res.data;
};

// Get tasks by user ID (ADMIN)
export const getTaskByUserId = async (userId) => {
  const res = await axiosInstance.get(`/assign/getTaskByUser/${userId}`);
  return res.data;
};

// Update assigned task status
export const updateAssignTask = async (taskId, status) => {
  const res = await axiosInstance.put(
    `/assign/updateAssignTask/${taskId}`,
    { status }
  );
  return res.data;
};

// Delete assigned task (ADMIN)
export const deleteAssignTask = async (assignTaskId) => {
  const res = await axiosInstance.delete(
    `/assign/deleteAssignTask/${assignTaskId}`
  );
  return res.data;
};
