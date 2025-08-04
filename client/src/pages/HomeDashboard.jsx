import { Link } from "react-router-dom";

export default function HomeDashboard() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Welcome to the Rating Platform</h2>
      <div className="list-group">
        <Link to="/admin" className="list-group-item list-group-item-action">Admin Dashboard</Link>
        <Link to="/user" className="list-group-item list-group-item-action">User Dashboard</Link>
        <Link to="/owner" className="list-group-item list-group-item-action">Store Owner Dashboard</Link>
        <Link to="/login" className="list-group-item list-group-item-action">Login</Link>
        <Link to="/register" className="list-group-item list-group-item-action">Register</Link>
        <Link to="/stores" className="list-group-item list-group-item-action">Browse Stores</Link>
      </div>
    </div>
  );
}
