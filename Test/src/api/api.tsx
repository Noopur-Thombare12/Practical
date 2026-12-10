import axios from 'axios';
import api_url from '../constant/api_url';

export const api = axios.create({
  baseURL: api_url.BASE_URL,
  timeout: 10000,
});
api.interceptors.request.use(
  config => {
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);
api.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    return Promise.reject(error);
  },
);
