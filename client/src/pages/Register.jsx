import { useState } from "react";
import API from "../services/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully. Please login.");
    } catch (err) {
      alert("Registration failed.");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" name="name" placeholder="Name" onChange={handleChange} minLength={20} maxLength={60} required />
        <input className="form-control mb-2" name="email" placeholder="Email" type="email" onChange={handleChange} required />
        <input className="form-control mb-2" name="address" placeholder="Address" maxLength={400} onChange={handleChange} required />
        <input className="form-control mb-3" name="password" placeholder="Password" type="password" onChange={handleChange} pattern="(?=.*[A-Z])(?=.*[@$!%*?&]).{8,16}" title="8-16 chars, at least 1 uppercase & 1 special character" required />
        <button className="btn btn-success" type="submit">Sign Up</button>
      </form>
    </div>
  );
}
