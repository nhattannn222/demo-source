import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// REPLACE THIS with your computer's local IP address
// You can find it by running 'ipconfig' in your terminal
const API_URL = 'http://172.26.109.156:5000/api'; 

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
