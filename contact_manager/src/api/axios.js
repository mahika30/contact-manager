import axios from 'axios';

const api = axios.create({
  // Based on your experimentalServices routePrefix requirement for the backend
  baseURL: '/_/backend/api',
});

export default api;
