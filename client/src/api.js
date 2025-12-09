import axios from 'axios';

// axios instance
const api = axios.create({
  baseURL: '', // thanks to proxy, לא צריך לכתוב http://localhost:5000
  timeout: 5000,
});

export default api;
