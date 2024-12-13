import axios from "axios";

import { config } from "../../../constant";
import { toast } from "react-toastify";


let API_URL = config.url.API_URL
// let IMAGE_UPLOAD = config.url.IMAGE_UPLOAD



export const register = (userData) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}register`, userData, {
        headers: {
          'ngrok-skip-browser-warning': 'true',
        },
      })
      .then((response) => {
        toast.success(response.data.message);
        resolve(response.data);
      })
      .catch((error) => {
        if (error.response) {
          // Handle 400 status code (Email already exists)
          if (error.response.status === 400) {
            const errorMessage = error.response.data.message || "Email already exists";
            toast.error(errorMessage);  // Show error toast for 400 status
            reject(errorMessage);       // Reject the promise with the error message
          } else {
            const errorMessage = error.response.data.message || "An error occurred";
            toast.error(errorMessage);  // Show general error toast
            reject(error.response.data);
          }
        } else if (error.request) {
          toast.error("No response received"); // Show error toast for no response
          reject("No response received");
        } else {
          toast.error(error.message); // Show error toast for any other errors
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
          // Handle 401 status code (Invalid password)
          if (error.response.status === 401) {
            const errorMessage = error.response.data.message || "Invalid password";
            toast.error(errorMessage);  // Show error toast for 401 status
            reject(errorMessage);       // Reject the promise with the error message
          } else {
            const errorMessage = error.response.data.message || "An error occurred";
            toast.error(errorMessage);  // Show general error toast
            reject(error.response.data);
          }
        } else if (error.request) {
          toast.error("No response received"); // Show error toast for no response
          reject("No response received");
        } else {
          toast.error(error.message); // Show error toast for any other errors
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
// export const reportDeviceIssue = (payload) => {
//   return axios.post(`${API_URL}report-device-issue`, payload, {
//     headers: {
//       'ngrok-skip-browser-warning': 'true',
//       'Content-Type': 'application/json',
//       'token': localStorage.getItem('token'),
//     },
//   })
// };


export const reportDeviceIssue = (payload) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}report-device-issue`, payload, {
        headers: {
          'ngrok-skip-browser-warning': 'true',
           'Content-Type': 'application/json',
           'token': localStorage.getItem('token'),
        },
      })
      .then((response) => {
        // Check the statusCode and show corresponding toast
        if (response.data.statusCode === 200) {
          toast.success(response.data.message); // Success message
          resolve(response.data);
        } else {
          toast.error(response.data.message); // Any unexpected status
          reject(response.data);
        }
      })
      .catch((error) => {
        // Handle error responses
        if (error.response) {
          const { data } = error.response;
          if (data.statusCode === 400) {
            toast.error(data.message); // Specific error message
          } else {
            toast.error("An unexpected error occurred"); // General error
          }
          reject(data);
        } else if (error.request) {
          toast.error("No response received from the server");
          reject("No response received");
        } else {
          toast.error("An error occurred: " + error.message);
          reject(error.message);
        }
      });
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
