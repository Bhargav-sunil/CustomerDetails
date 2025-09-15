import axios from "axios";

const BASE_URL = "https://customerdetails-zluo.onrender.com";

const api = axios.create({
  baseURL: BASE_URL,
});

export default api;
