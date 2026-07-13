import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css";

function Register() {

  const navigate = useNavigate();

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [password, setPassword] = useState("");
const [address, setAddress] = useState("");

const handleRegister = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/user/register",
      {
        name,
        email,
        phone,
        address,
        password,
      }
    );

    alert(response.data.message);

    navigate("/login");

  } catch (error) {
    alert(error.response?.data?.message || "Registration Failed");
  }
};
  return (

    <div className="register-container">

      <div className="register-box">

        <h1>🏥 Book Your Doctor</h1>

        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>

          <div className="input-group">

            <label>Full Name</label>

           <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

          </div>

          <div className="input-group">

            <label>Email</label>

           <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          <div className="input-group">

            <label>Phone</label>

            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

          </div>

          <div className="input-group">

            <label>Address</label>

            <input
              type="text"
              placeholder="Enter your address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

          </div>

          <button type="submit">

            Register

          </button>

        </form>

        <p>

          Already have an account?

          <Link to="/login"> Login</Link>

        </p>

      </div>

    </div>

  );

}

export default Register;