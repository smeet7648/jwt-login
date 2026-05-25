// save token
export function login(token) {
  localStorage.setItem("token", token);
}

// remove token
export function logout() {
  localStorage.removeItem("token");
}

// check login
export function isAuthenticated() {
  return localStorage.getItem("token") !== null;
}