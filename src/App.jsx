import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import AllNotifications from "./AllNotifications";
import PriorityNotifications from "./PriorityNotifications";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="nav">
        <NavLink to="/">All Notifications</NavLink>
        <NavLink to="/priority">Priority Notifications</NavLink>
      </div>

      <Routes>
        <Route path="/" element={<AllNotifications />} />
        <Route path="/priority" element={<PriorityNotifications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;