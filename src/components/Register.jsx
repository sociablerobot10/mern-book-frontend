import { useState, useEffect } from "react";
import { login, register } from "../utils/api";

export function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  function handleRegister(username, password) {
    register(username, password)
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
        handleRegister(username, password);
      }}
    >
      <div className="">
        <h4>USERNAME</h4>
        <input
          onChange={(e) => setUsername(e.target.value)}
          value={username}
          type="text"
        />
      </div>
      <div className="">
        <h4>PASSWORD</h4>
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="text"
        />
      </div>
      <button type="submit">SIGN UP</button>
    </form>
  );
}
