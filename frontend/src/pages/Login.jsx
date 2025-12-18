import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/userapi";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ email, password });

      console.log("Login Response:", res); // 👈 check here

      localStorage.setItem("token", res.token);
      localStorage.setItem("username",res.user.name);
      navigate("/dashboard/add-task");
    } catch (err) {
      alert("Invalid credentials");
    }
  };


  return (
    <div className="container mt-5 text-center">
      <h3>Login</h3>

      <form onSubmit={handleLogin}>
        <input className="form-control mb-3 mx-auto" type="email"
          placeholder="Email" style={{ maxWidth: "300px" }}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input className="form-control mb-3 mx-auto" type="password"
          placeholder="Password" style={{ maxWidth: "300px" }}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-info" style={{ width: "300px" }}>
          Login
        </button>
      </form>

      <p className="mt-3">
        New user? <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default Login;
