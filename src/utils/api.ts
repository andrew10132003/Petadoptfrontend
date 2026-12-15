
import axios from "axios";

const api = axios.create({
  baseURL: "https://petadoptbackend.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;