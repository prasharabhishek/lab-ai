import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import { config } from "../../constant";

const API_BASE_URL = config?.url?.API_URL;
const apiInterceptor = axios.create({
  baseURL: API_BASE_URL,
});

apiInterceptor.interceptors.request.use(
  (config) => {
    const userInfo = secureLocalStorage.getItem("token");

    if (userInfo) {
      config.headers["Authorization"] = `Bearer ${userInfo}`;
    }
    // Add Content-Type header for form-urlencoded data
    config.headers["Content-Type"] = "application/x-www-form-urlencoded";
    // Authorization: `Bearer ${secureLocalStorage.getItem('token')}`
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiInterceptor.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { response } = error;

    if (response) {
      const { data, status } = response;
      // console.log(response?.data?.detail,'datata',response?.status)
      if (status == 401 && data?.detail == "Could not validate credentials") {
        secureLocalStorage.clear();
        window.location.href = "/sign-in";
      }
    }
    return Promise.reject(error);
  }
);

export default apiInterceptor;
