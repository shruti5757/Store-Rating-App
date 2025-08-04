import { useEffect, useState } from "react";
import API from "../services/api";

export default function StoreList() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    API.get("/stores/all").then((res) => setStores(res.data));
  }, []);

  return (
    <div className="container mt-5">
      <h3>All Stores</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>{store.avgRating?.toFixed(1) || 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
