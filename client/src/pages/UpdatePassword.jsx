import { useState } from "react";
import API from "../services/api";

export default function UpdatePassword() {
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put("/users/update-password", { password });
      alert("Password updated.");
    } catch (err) {
      alert("Update failed.");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Update Password</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          className="form-control mb-3"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          pattern="(?=.*[A-Z])(?=.*[@$!%*?&]).{8,16}"
        />
        <button type="submit" className="btn btn-warning">Update</button>
      </form>
    </div>
  );
}
