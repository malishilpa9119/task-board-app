import axios from "axios";

const API = "http://127.0.0.1:8000";

export const getTasks = () => axios.get(`${API}/tasks`);

export const addTask = (data) =>
  axios.post(`${API}/tasks`, data);

export const toggleTask = (id) =>
  axios.put(`${API}/tasks/${id}`);

export const deleteTask = (id) =>
  axios.delete(`${API}/tasks/${id}`);