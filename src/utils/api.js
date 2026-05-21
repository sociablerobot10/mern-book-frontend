const baseUrl = "http://localhost:3000/api/users/";

export function register(username, password) {
  return fetch(`${baseUrl}register/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({ username, password }),
  });
}

export function login(username, password) {
  return fetch(`${baseUrl}login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({ username, password }),
  });
}
