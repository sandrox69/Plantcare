import "./App.css";
import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [plantName, setPlantName] = useState("");
  const [remainderDate, setRemainderDate] = useState("");
  const [remainders, setRemainders] = useState([]);

  // Fetch all remainders
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/remainders")
      .then((res) => setRemainders(res.data))
      .catch((err) => console.error("Error fetching remainders:", err));
  }, []);

  // Add a new remainder
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!plantName || !remainderDate) {
      alert("Please fill in all fields!");
      return;
    }

    axios
      .post("http://localhost:5000/api/remainders", { plantName, remainderDate })
      .then((res) => {
        setRemainders([...remainders, res.data]);
        setPlantName("");
        setRemainderDate("");
      })
      .catch((err) => console.error("Error adding remainder:", err));
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif" }}>
      <h1>🌿 Plant Care Remainder</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Plant Name"
          value={plantName}
          onChange={(e) => setPlantName(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <input
          type="date"
          value={remainderDate}
          onChange={(e) => setRemainderDate(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>
  🌿 Add
        </button>
      </form>

      <h2>🗓 Upcoming Remainders</h2>
      {remainders.length === 0 ? (
        <p>No remainders yet.</p>
      ) : (
        <ul>
          {remainders.map((r) => (
            <li key={r._id}>
              <strong>{r.plantName}</strong> — {new Date(r.remainderDate).toLocaleDateString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
