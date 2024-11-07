import axios from "axios";

import { config } from "../../../constant";
import { toast } from "react-toastify";

let API_URL = config.url.API_URL
let IMAGE_UPLOAD = config.url.IMAGE_UPLOAD



export const register = (userData) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}/register`, userData)
      .then((response) => {
        toast.success(response.data.message);
        resolve(response.data);
      })

      .catch((error) => {
        if (error.response) {
          reject(error.response.data);
        } else if (error.request) {
          reject("No response received");
        } else {
          reject(error.message);
        }
      });
  });
};

export const login = (userData) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}login`, userData)
      .then((response) => {
        toast.success(response.data.message);
        resolve(response.data);
      })

      .catch((error) => {
        if (error.response) {
          reject(error.response.data);
        } else if (error.request) {
          reject("No response received");
        } else {
          reject(error.message);
        }
      });
  });
};


export const imageUpload = (useData) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${IMAGE_UPLOAD}predict`, useData)
      .then((response) => {
        toast.success(response.data.message);
        resolve(response.data);
      })

      .catch((error) => {
        if (error.response) {
          reject(error.response.data);
        } else if (error.request) {
          reject("No response received");
        } else {
          reject(error.message);
        }
      });
  });
}

export const secretKey = (payload) => {
  return new Promise((resolve, reject) => {

    const config = {
      headers: {
        "Content-Type": "application/json"
      }
    }
    axios
      .post(`${API_URL}process_payment`, payload, config)
      .then((response) => {
        toast.success(response.data.message);
        resolve(response.data);
      })

      .catch((error) => {
        console.log(error.response?.data, "error ")
        if (error.response) {
          toast.error(error.response.data.message);
          reject(error.response.data);
        } else if (error.request) {
          reject("No response received");
        } else {
          reject(error.message);
        }
      });
  });
}

export const saveTransaction = (payload) => {
  return new Promise((resolve, reject) => {

    const config = {
      headers: {
        "Content-Type": "application/json"
      }
    }
    axios
      .post(`${API_URL}create-checkout-session`, payload)
      .then((response) => {
        toast.success(response.data.message);
        resolve(response.data);
      })

      .catch((error) => {
        console.log(error.response?.data, "error ")
        if (error.response) {
          toast.error(error.response.data.message);
          reject(error.response.data);
        } else if (error.request) {
          reject("No response received");
        } else {
          reject(error.message);
        }
      });
  });
}


