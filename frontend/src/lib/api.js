const API = `${process.env.REACT_APP_BACKEND_URL || ""}/api`;
const TOKEN_KEY = "rf_admin_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY));

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = {};
  if (auth) headers.Authorization = `Bearer ${getToken()}`;
  if (body) headers["Content-Type"] = "application/json";
  const response = await fetch(API + path, { method, headers, body: JSON.stringify(body) });
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`);
    error.response = { status: response.status, data: await response.json().catch(() => null) };
    throw error;
  }
  return response.json();
}

export const fetchContent = () => request("/content");
export const fetchSettings = () => request("/settings");
export const login = (password) => request("/admin/login", { method: "POST", body: { password } }).then(r => r.token);
export const checkSession = () => request("/admin/me", { auth: true });
export const saveSettings = (body) => request("/settings", { method: "PUT", body, auth: true });
