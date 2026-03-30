import Cookies from "js-cookie"; // Moved up
import axios from "axios";
import { baseURL } from "./helpers/baseURL";

export const publicAxios = axios.create({
  baseURL,
  timeout: 5000,
  headers: { "content-type": "application/json", accept: "application/json" },
  withCredentials: true,
});

export const publicAxiosFileUpload = axios.create({
  baseURL,
  timeout: 5000,
  headers: {
    "content-type": "multipart/form-data",
    accept: "application/json",
  },
  withCredentials: true,
});

const getAuthBaseUrl = (tenant) =>
  tenant === "public" ? baseURL : `${baseURL}/clients/${tenant}`;

let token;
let tenant;

function getToken() {
  if (token && typeof token === "string") return token;
  return (
    Cookies.get("token") ||
    Cookies.get("access_token") ||
    Cookies.get("access") ||
    ""
  );
}

const authAxios = axios.create({
  baseURL,
  timeout: 7000,
  headers: {
    "content-type": "application/json",
    accept: "application/json",
  },
  withCredentials: true,
});

const authAxiosFileUpload = axios.create({
  baseURL,
  headers: {
    "content-type": "multipart/form-data",
    accept: "application/json",
  },
  withCredentials: true,
});

authAxios.interceptors.request.use((config) => {
  config.withCredentials = true;
  return config;
});



export const updateToken = (newToken, newTenant) => {
  token = newToken != null ? newToken : (Cookies.get("token") || Cookies.get("access_token") || Cookies.get("access"));
  tenant = newTenant;
  const authHeader = token ? `Bearer ${token}` : "";
  authAxios.defaults.headers.common["Authorization"] = authHeader;
  authAxiosFileUpload.defaults.headers.common["Authorization"] = authHeader;
  authAxios.defaults.baseURL = getAuthBaseUrl(newTenant);
  authAxiosFileUpload.defaults.baseURL = getAuthBaseUrl(newTenant);
  authAxios.defaults.withCredentials = true;
authAxiosFileUpload.defaults.withCredentials = true;
};

export const setInitialToken = () => {
  token = Cookies.get("token") || Cookies.get("access_token") || Cookies.get("access");
  tenant = Cookies.get("tenant");
  const authHeader = token ? `Bearer ${token}` : "";
  authAxios.defaults.headers.common["Authorization"] = authHeader;
  authAxiosFileUpload.defaults.headers.common["Authorization"] = authHeader;
  authAxios.defaults.baseURL = getAuthBaseUrl(tenant);
  authAxiosFileUpload.defaults.baseURL = getAuthBaseUrl(tenant);
};

setInitialToken();

export { authAxios, authAxiosFileUpload };
