import React, { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {
  const [stores, setStores] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/admin/stores");
        setStores(response.data);
      } catch (err) {
        console.error("Error fetching stores:", err);
        setError('Failed to load stores.');
      }
    };

    fetchStores();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Store List</h1>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <ul>
          {stores.length === 0 && !error && <p>No stores available.</p>}
          {stores.map((store) => (
            <li key={store.id}>
              <strong>{store.name}</strong> - {store.address}
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;
