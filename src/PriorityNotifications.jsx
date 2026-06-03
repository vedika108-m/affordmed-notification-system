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

function PriorityNotifications() {
  const [limit, setLimit] = useState(10);

  const priority = { Placement: 3, Result: 2, Event: 1 };

  const sorted = [...sampleData]
    .sort((a, b) => {
      const typePriority = priority[b.Type] - priority[a.Type];
      if (typePriority !== 0) return typePriority;
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, limit);

  return (
    <div className="app">
      <h1>Priority Notifications</h1>

      <select
        value={limit}
        onChange={(e) => setLimit(Number(e.target.value))}
      >
        <option value={3}>Top 3</option>
        <option value={5}>Top 5</option>
        <option value={10}>Top 10</option>
      </select>

      {sorted.map((item, index) => (
        <div
          className={item.viewed ? "card viewed" : "card new"}
          key={item.ID}
        >
          <h2>
            #{index + 1} {item.Type}
          </h2>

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

export default PriorityNotifications;