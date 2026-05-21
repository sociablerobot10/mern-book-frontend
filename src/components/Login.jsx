import { useState, useEffect } from "react";
import { login } from "../utils/api";

export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  function handleLogin(username, password) {
    login(username, password)
      .then((res) => {
        return res.json();
      })
      .then((data) => localStorage.setItem("token", data.token));
  }
  return (
    <form
      className="  flex
      flex-col
      gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        handleLogin(username, password);
      }}
    >
      <div className="login-username">
        <h4>Username</h4>
        <input
          onChange={(e) => setUsername(e.target.value)}
          value={username}
          type="text"
        />
      </div>
      <div className="login-pw">
        <h4>Password</h4>
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="text"
        />
      </div>
      <button type="submit">Login</button>
    </form>
  );
}
