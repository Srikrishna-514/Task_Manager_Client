import axios from "axios";

const API = axios.create({
  baseURL: "https://task-manager-server-kmnr.onrender.com",
});

export default API;
