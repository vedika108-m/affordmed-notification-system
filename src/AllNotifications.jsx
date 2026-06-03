import { useState } from "react";
import "./App.css";

const sampleData = [
  { ID: "1", Type: "Result", Message: "mid-sem", Timestamp: "2026-04-22 17:51:30", viewed: false },
  { ID: "2", Type: "Placement", Message: "CSX Corporation hiring", Timestamp: "2026-04-22 17:51:18", viewed: false },
  { ID: "3", Type: "Event", Message: "farewell", Timestamp: "2026-04-22 17:51:06", viewed: true },
  { ID: "4", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:50:42", viewed: false },
  { ID: "5", Type: "Event", Message: "tech-fest", Timestamp: "2026-04-22 17:50:06", viewed: true },
  { ID: "6", Type: "Placement", Message: "Advanced Micro Devices Inc. hiring", Timestamp: "2026-04-22 17:49:42", viewed: false },
];

function AllNotifications() {
  const [selectedType, setSelectedType] = useState("All");

  const filtered =
    selectedType === "All"
      ? sampleData
      : sampleData.filter((item) => item.Type === selectedType);

  return (
    <div className="app">
      <h1>All Notifications</h1>

      <select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Placement">Placement</option>
        <option value="Result">Result</option>
        <option value="Event">Event</option>
      </select>

      {filtered.map((item) => (
        <div
          className={item.viewed ? "card viewed" : "card new"}
          key={item.ID}
        >
          <h2>{item.Type}</h2>
          <p>{item.Message}</p>
          <small>{item.Timestamp}</small>

          <span
            className={
              item.viewed
                ? "status viewed-status"
                : "status new-status"
            }
          >
            {item.viewed ? "Viewed" : "New"}
          </span>
        </div>
      ))}
    </div>
  );
}

export default AllNotifications;