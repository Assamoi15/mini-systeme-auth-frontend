import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const getToken = () => localStorage.getItem('token');
const getRole = () => localStorage.getItem('role');

const authHeaders = () => ({
  headers: { Authorization: `Bearer ${getToken()}` }
});

export const register = (username, password) => 
  axios.post(`${API_URL}/auth/register`, { username, password });

export const registerAdmin = (username, password) => 
  axios.post(`${API_URL}/auth/register-admin`, { username, password });

export const login = async (username, password) => {
  const response = await axios.post(`${API_URL}/auth/login`, { username, password });
  localStorage.setItem('token', response.data.token);
  localStorage.setItem('role', response.data.role);
  localStorage.setItem('username', username);
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('username');
};

export const isAuthenticated = () => !!getToken();
export const isAdmin = () => getRole() === 'ADMIN';
export const getUsername = () => localStorage.getItem('username');

export const changePassword = (oldPassword, newPassword) =>
  axios.put(`${API_URL}/user/password`, { oldPassword, newPassword }, authHeaders());

export const getAllUsers = () =>
  axios.get(`${API_URL}/admin/users`, authHeaders());

export const deleteUser = (id) =>
  axios.delete(`${API_URL}/admin/users/${id}`, authHeaders());

export const getStats = () =>
  axios.get(`${API_URL}/admin/stats`, authHeaders());