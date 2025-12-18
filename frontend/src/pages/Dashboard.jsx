import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import AddTask from "./AddTask";
import TaskList from "./TaskList";
import UsersList from "./UsersList";

const Dashboard = () => {
  
  return (
    <Layout>
      <Routes>
        <Route path="add-task" element={<AddTask />} />
        <Route path="tasks" element={<TaskList />} />
        <Route path="users" element={<UsersList />} />
      </Routes>
    </Layout>
  );
};

export default Dashboard;
