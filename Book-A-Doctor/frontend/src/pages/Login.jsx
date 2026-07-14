import { useState } from "react";
<<<<<<< HEAD
import { useNavigate, Link } from "react-router-dom";
=======
import { Link, useNavigate } from "react-router-dom";
>>>>>>> 0cdfee240d684bd18fe859c70125c58d40e2a9c0
import axios from "axios";
import "./Login.css";

function Login() {
<<<<<<< HEAD
  const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/user/login",
      {
        email,
        password,
      }
    );

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));

    alert("Login Successful");

    navigate("/Home");

  } catch (error) {
    alert(error.response?.data?.message || "Login Failed");
  }
};
=======

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/api/user/login",
        formData
      );

      if (response.data.success) {

        localStorage.setItem("token", response.data.token);

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        alert("Login Successful");

        // Redirect to Contact Page
        navigate("/contact");
      }

    } catch (error) {

      alert(
        error.response?.data?.message || "Login Failed"
      );

    }
  };

>>>>>>> 0cdfee240d684bd18fe859c70125c58d40e2a9c0
  return (
    <div className="login-container">

      <div className="login-box">

        <h1>🏥 Book Your Doctor</h1>

        <h2>Welcome Back</h2>

<<<<<<< HEAD
        <form onSubmit={handleLogin}>
=======
        <form onSubmit={handleSubmit}>
>>>>>>> 0cdfee240d684bd18fe859c70125c58d40e2a9c0

          <div className="input-group">

            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
<<<<<<< HEAD
              value={email}
              onChange={(e) => setEmail(e.target.value)}
=======
              value={formData.email}
              onChange={handleChange}
              required
>>>>>>> 0cdfee240d684bd18fe859c70125c58d40e2a9c0
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
<<<<<<< HEAD
              value={password}
              onChange={(e) => setPassword(e.target.value)}
=======
              value={formData.password}
              onChange={handleChange}
              required
>>>>>>> 0cdfee240d684bd18fe859c70125c58d40e2a9c0
            />

          </div>

          <button type="submit">
            Login
          </button>

        </form>

        <p>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;
