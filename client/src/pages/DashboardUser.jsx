import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function DashboardUser() {
  const [stores, setStores] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    const res = await API.get("/user/stores");
    setStores(res.data);
  };

  const handleRatingSubmit = async (storeId, rating) => {
    try {
      await API.post(`/user/rate/${storeId}`, { rating });
      alert("Rating submitted");
      fetchStores(); // refresh updated ratings
    } catch {
      alert("Failed to submit rating");
    }
  };

  const filteredStores = stores.filter(
    (s) =>
      s.name.toLowerCase().includes(filter.toLowerCase()) ||
      s.address.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h2 className="mb-4">User Dashboard - Rate Stores</h2>

        {/* Filter */}
        <input
          type="text"
          className="form-control mb-4"
          placeholder="Search stores by name or address"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />

        {/* Store List */}
        {filteredStores.length === 0 ? (
          <p>No stores found.</p>
        ) : (
          <table className="table table-bordered">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Address</th>
                <th>Overall Rating</th>
                <th>Your Rating</th>
                <th>Update Rating</th>
              </tr>
            </thead>
            <tbody>
              {filteredStores.map((store) => (
                <tr key={store.id}>
                  <td>{store.name}</td>
                  <td>{store.address}</td>
                  <td>{store.avgRating?.toFixed(1) ?? "N/A"}</td>
                  <td>{store.userRating ?? "Not rated"}</td>
                  <td>
                    <select
                      className="form-select"
                      defaultValue={store.userRating ?? ""}
                      onChange={(e) => {
                        const newRating = parseInt(e.target.value);
                        if (newRating >= 1 && newRating <= 5) {
                          handleRatingSubmit(store.id, newRating);
                        }
                      }}
                    >
                      <option value="">Select</option>
                      {[1, 2, 3, 4, 5].map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Change Password Section */}
        <div className="mt-5">
          <h4>Change Password</h4>
          <ChangePasswordForm />
        </div>
      </div>
    </>
  );
}

// Subcomponent: Change Password Form
function ChangePasswordForm() {
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put("/users/update-password", { password });
      alert("Password updated successfully");
      setPassword("");
    } catch {
      alert("Failed to update password");
    }
  };

  return (
    <form className="row g-3 mt-2" onSubmit={handleSubmit}>
      <div className="col-md-6">
        <input
          type="password"
          className="form-control"
          placeholder="New Password"
          required
          pattern="(?=.*[A-Z])(?=.*[@$!%*?&]).{8,16}"
          title="8-16 chars, at least 1 uppercase and 1 special char"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="col-md-6">
        <button type="submit" className="btn btn-warning w-100">
          Update Password
        </button>
      </div>
    </form>
  );
}
