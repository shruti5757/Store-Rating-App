import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function DashboardAdmin() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [filter, setFilter] = useState("");

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "user"
  });

  const [newStore, setNewStore] = useState({
    name: "",
    email: "",
    address: ""
  });

  const fetchData = async () => {
    const statsRes = await API.get("/admin/stats");
    const usersRes = await API.get("/admin/users");
    const storesRes = await API.get("/admin/stores");

    setStats(statsRes.data);
    setUsers(usersRes.data);
    setStores(storesRes.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredUsers = users.filter(
    u =>
      u.name.toLowerCase().includes(filter.toLowerCase()) ||
      u.email.toLowerCase().includes(filter.toLowerCase()) ||
      u.address.toLowerCase().includes(filter.toLowerCase()) ||
      u.role.toLowerCase().includes(filter.toLowerCase())
  );

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/users", newUser);
      alert("User added successfully");
      setNewUser({ name: "", email: "", address: "", password: "", role: "user" });
      fetchData();
    } catch {
      alert("Failed to add user");
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/stores", newStore);
      alert("Store added successfully");
      setNewStore({ name: "", email: "", address: "" });
      fetchData();
    } catch {
      alert("Failed to add store");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h2 className="mb-4">Admin Dashboard</h2>

        {/* Summary Cards */}
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="card text-center p-3">
              <h5>Total Users</h5>
              <p>{stats.userCount ?? "Loading..."}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-center p-3">
              <h5>Total Stores</h5>
              <p>{stats.storeCount ?? "Loading..."}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-center p-3">
              <h5>Total Ratings</h5>
              <p>{stats.ratingCount ?? "Loading..."}</p>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Filter users by name, email, address, or role..."
            className="form-control"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        {/* Users Table */}
        <h4 className="mt-4 mb-2">Users</h4>
        <table className="table table-bordered table-sm">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.address}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Add New User Form */}
        <h4 className="mt-4">Add New User</h4>
        <form className="row g-3 mb-5" onSubmit={handleAddUser}>
          <div className="col-md-6">
            <input className="form-control" placeholder="Name" required minLength={20} maxLength={60}
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <input className="form-control" type="email" placeholder="Email" required
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <input className="form-control" placeholder="Address" maxLength={400}
              value={newUser.address}
              onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <input className="form-control" type="password" placeholder="Password"
              pattern="(?=.*[A-Z])(?=.*[@$!%*?&]).{8,16}" required
              title="8-16 characters, at least 1 uppercase & 1 special character"
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <select className="form-select"
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            >
              <option value="user">Normal User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="col-md-6">
            <button type="submit" className="btn btn-success w-100">Add User</button>
          </div>
        </form>

        {/* Stores Table */}
        <h4 className="mt-4 mb-2">Stores</h4>
        <table className="table table-bordered table-sm">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.address}</td>
                <td>{s.rating?.toFixed(1) ?? "N/A"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Add New Store Form */}
        <h4 className="mt-4">Add New Store</h4>
        <form className="row g-3 mb-5" onSubmit={handleAddStore}>
          <div className="col-md-4">
            <input className="form-control" placeholder="Store Name" required
              value={newStore.name}
              onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
            />
          </div>
          <div className="col-md-4">
            <input className="form-control" type="email" placeholder="Store Email"
              value={newStore.email}
              onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
            />
          </div>
          <div className="col-md-4">
            <input className="form-control" placeholder="Address"
              value={newStore.address}
              onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
            />
          </div>
          <div className="col-md-12">
            <button type="submit" className="btn btn-primary w-100">Add Store</button>
          </div>
        </form>
      </div>
    </>
  );
}
