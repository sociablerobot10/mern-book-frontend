import { useState, useEffect } from "react";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import "./App.css";
import { Routes, Route, NavLink } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="max-w-sm mx-auto">
        <nav className="flex justify-between items-center py-4 px-1">
          <span className> BookTracker</span>
          <div className="flex gap-2">
            <NavLink
              className="bg-blue-700 text-white py-1 px-4 rounded"
              to="/register"
            >
              {" "}
              REGISTER
            </NavLink>

            <Routes>
              <Route path="/register" element={<Register />} />
            </Routes>
          </div>
        </nav>
      </div>
    </>
  );
}

export default App;
