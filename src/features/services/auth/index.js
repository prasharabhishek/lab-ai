import axios from "axios";

import { config } from "../../../constant";
import { toast } from "react-toastify";

let API_URL = config.url.API_URL
let IMAGE_UPLOAD = config.url.IMAGE_UPLOAD



export const register = (userData) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}register`, userData,{
        headers: {
          'ngrok-skip-browser-warning': 'true',
        }})  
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
      .post(`${API_URL}login`, userData,{
        headers: {
          'ngrok-skip-browser-warning': 'true',
        }})  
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
      .post(`${API_URL}predict`, useData)
      .then((response) => {
        toast.success(response.data.message);
        resolve(response.data);
      })

      .catch((error) => {
        console.log(error.response, "error.responseerror.responseerror.response")
        if (error.response) {
          reject(error.response.data);
          toast.error(error.response.data.error);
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
        'ngrok-skip-browser-warning': 'true',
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
        'ngrok-skip-browser-warning': 'true',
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


// Get user reports
export const getUserReports = () => {
  return axios.get(`${API_URL}getUserReports`, {
    headers: {
      'ngrok-skip-browser-warning': 'true',
      'Content-Type': 'application/json',
      'token': localStorage.getItem('token'),
    },
  });
};

// Get detailed report issue
export const getReportedIssue = (payload) => {
  return axios.post(`${API_URL}getReportedIssue`,payload,{
    headers: {
      'ngrok-skip-browser-warning': 'true',
      'Content-Type': 'application/json',
      'token': localStorage.getItem('token'),
    },
  });
};

// Report a device issue
export const reportDeviceIssue = (payload) => {
  return axios.post(`${API_URL}report-device-issue`, payload, {
    headers: {
      'ngrok-skip-browser-warning': 'true',
      'Content-Type': 'application/json',
      'token': localStorage.getItem('token'),
    },
  });
};


// Logout user

export const logout = () => {
  return axios.get(`${API_URL}logout`, {
    headers: {
      'ngrok-skip-browser-warning': 'true',
      "Content-Type": "application/json",
      'token': localStorage.getItem('token'), 
    },
  });
};


// Forgot password

export const forgotPassword = (payload) => {
  return axios.post(`${API_URL}forgot-password`, payload, {
    headers: {
      'ngrok-skip-browser-warning': 'true',
      'Content-Type': 'application/json',
    },
  });
};




export const resetPassword = (userData) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}reset-password`, userData,{
        headers: {
          'ngrok-skip-browser-warning': 'true',
        }})  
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





export const getPaymentDetails = (payload) => {
  return new Promise((resolve, reject) => {

    axios
      .get(`${API_URL}subscription-detail`, payload)
      .then((response) => {
        // toast.success(response.data.message);
        resolve(response);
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
