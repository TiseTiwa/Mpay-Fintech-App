import axios from "axios";

const axiosInstance = axios.create({
  baseURL: " https://mpay-server-ozr6.onrender.com",
});

export default axiosInstance;
