import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  FaUser, FaPlus, FaUsers, FaClipboardList,
  FaSignOutAlt, FaAngleDoubleLeft, FaAngleDoubleRight
} from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    setUserName(storedName);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      className="sidebar bg-primary text-white p-3"
      style={{
        width: collapsed ? "80px" : "250px",
        transition: "0.3s",
        position: "relative"
      }}
    >

      {/* collapse button */}
      <button
        className="btn btn-primary toggle-btn"
        onClick={() => setCollapsed(!collapsed)}
        style={{
          position: "absolute",
          right: "0",
          top: "20px",
          borderRadius: "50%",
          width: "35px",
          height: "35px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        {collapsed ? <FaAngleDoubleRight /> : <FaAngleDoubleLeft />}
      </button>

      {/* hide title when collapsed */}
      {!collapsed && <h5 className="mb-4 fw-bold">Dashboard</h5>}

      {/* user */}
      <p className="mb-4 d-flex align-items-center sidebar-user">
        <FaUser className="me-2" />
        {!collapsed && <strong>{userName}</strong>}
      </p>

      {/* Nav Links */}
      <NavLink className="d-flex align-items-center sidebar-link" to="/dashboard/add-task">
        <FaPlus className="me-2" />
        {!collapsed && "Add Task"}
      </NavLink>

      <NavLink className="d-flex align-items-center sidebar-link" to="/dashboard/users">
        <FaUsers className="me-2" />
        {!collapsed && "Users List"}
      </NavLink>

      <NavLink className="d-flex align-items-center sidebar-link" to="/dashboard/tasks">
        <FaClipboardList className="me-2" />
        {!collapsed && "Task List"}
      </NavLink>

      <hr />

      {/* logout */}
      <button
        className="sidebar-btn  d-flex align-items-center w-100 "
        onClick={logout}
        style={{ justifyContent: collapsed ? "center" : "flex-start" }}
      >
        <FaSignOutAlt className="me-2" />
        {!collapsed && "Logout"}
      </button>

    </div>
  );
};

export default Sidebar;
