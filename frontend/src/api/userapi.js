import axiosInstance from "./axiosInstance";

// Register user
export const registerUser = async (data) => {
  const res = await axiosInstance.post("/user/register", data);
  return res.data;
};

// Login user
export const loginUser = async (data) => {
  const res = await axiosInstance.post("/user/login", data);
  return res.data;
};

// Get logged-in user info
export const getUserInfo = async () => {
  const res = await axiosInstance.get("/user/getUserInfo");
  return res.data;
};

// Get all users (ADMIN)
export const getAllUsers = async () => {
  const res = await axiosInstance.get("/user/getAllUsers");
  return res.data;
};

// Delete user (ADMIN)
export const deleteUser = async (id) => {
  const res = await axiosInstance.delete(`/user/deleteUser/${id}`);
  return res.data;
};
