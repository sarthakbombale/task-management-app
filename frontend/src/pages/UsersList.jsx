import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const UsersList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axiosInstance.get("/user/getAllUsers")
      .then(res => setUsers(res.data.users));
  }, []);

  return (
    <>
      <h3>Users</h3>
      <ul className="list-group">
        {users.map(u => (
          <li key={u.id} className="list-group-item">
            {u.name} - {u.email}
          </li>
        ))}
      </ul>
    </>
  );
};

export default UsersList;
