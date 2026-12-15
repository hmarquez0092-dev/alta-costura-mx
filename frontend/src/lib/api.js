import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const TOKEN_KEY = "rf_admin_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY));
const auth = () => ({ headers: { Authorization: `Bearer ${getToken()}` } });

export const fetchContent = () => axios.get(`${API}/content`).then((r) => r.data);
export const fetchSettings = () => axios.get(`${API}/settings`).then((r) => r.data);
export const login = (password) => axios.post(`${API}/admin/login`, { password }).then((r) => r.data.token);
export const checkSession = () => axios.get(`${API}/admin/me`, auth()).then((r) => r.data);
export const saveSettings = (data) => axios.put(`${API}/settings`, data, auth()).then((r) => r.data);
