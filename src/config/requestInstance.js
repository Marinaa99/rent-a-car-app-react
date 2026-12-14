import axios from "axios";
import {storageService} from "../services/StorageService.js";
import {storageKeys} from "./config";
import {mockAdapter} from "../demo/mockApi.js";

export const requestInstance = axios.create();

requestInstance.defaults.baseURL = import.meta.env.VITE_API_URL || 'https://rentacarapi.amplitudo.me/api/'

// Demo mode is on unless VITE_DEMO_MODE=false: the original API is offline,
// so requests are answered in the browser with sample data.
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== 'false';
if (DEMO_MODE) {
    requestInstance.defaults.adapter = mockAdapter;
}
requestInstance.defaults.headers['Accept'] = "application/json";

requestInstance.interceptors.request.use(
    async (config) => {
        config.headers.Authorization = storageService.exists(storageKeys.USER) ?
            `Bearer ${storageService.get(storageKeys.USER)}`
            : 'undefined';
        return config;
    },
    (error) => {
        Promise.reject(error)
    }
)