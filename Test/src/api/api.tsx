import axios from "axios";

export const api = axios.create({
    baseURL: 'https://dummyjson.com',
    timeout: 10000,
})

api.interceptors.request.use(
    config => {
        return config;
    },
    error => {
        Promise.reject(error)
    }
)
api.interceptors.response.use(
    response => {
        return response;
    },
    error => {
        Promise.reject(error)
    }
)