import axios from "axios";
import { Platform } from "react-native";

const API_HOST = "172.25.173.17"; //aqui cambia la ip por la local w

const loggerInterceptor = (config: any) => {
  console.log('🌐 Request:', {
    method: config.method?.toUpperCase(),
    url: config.url,
    baseURL: config.baseURL,
    data: config.data
  });
  return config;
};

const api = axios.create({
  baseURL: `http://${API_HOST}:3000/api/dsm43`,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  timeout: 30000,
  validateStatus: (status) => status < 500 
});

api.interceptors.request.use(loggerInterceptor);

api.interceptors.response.use(
  response => {
    console.log('Response:', {
      status: response.status,
      data: response.data
    });
    return response;
  },
  error => {
    console.error('Error:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status
    });
    return Promise.reject(error);
  }
);

export const pandoraApi = api;
