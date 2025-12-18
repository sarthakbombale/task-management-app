import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api/userapi";

const RegisterPage = () => {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      alert("Registered successfully");
      navigate("/login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="container mt-5 text-center">
      <h3>Register</h3>

      <form onSubmit={handleRegister}>
        <input className="form-control mb-2 mx-auto" style={{ width: "300px" }}
          name="name" placeholder="Name" onChange={handleChange}
        />
        <input className="form-control mb-2 mx-auto" style={{ width: "300px" }}
          name="email" placeholder="Email" onChange={handleChange}
        />
        <input className="form-control mb-2 mx-auto" style={{ width: "300px" }}
          type="password" name="password" placeholder="Password"
          onChange={handleChange}
        />

        <button className="btn btn-success" style={{ width: "300px" }}>
          Register
        </button>
      </form>

      <p className="mt-3">
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
