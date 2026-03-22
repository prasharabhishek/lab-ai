import axios from "axios";

import { config } from "../../../constant";
import { toast } from "react-toastify";

let API_URL = config.url.API_URL
// let IMAGE_UPLOAD = config.url.IMAGE_UPLOAD



export const getAllScretKeys = (userData) => {
  return new Promise((resolve, reject) => {
    axios
      .get(`${API_URL}getallKeys`, userData)
      .then((response) => {
        // toast.success(response.data.message);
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



export const generateKeys = ({formData, config}) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}generate-api-key`, formData, config)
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


export const deleteKey = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}delete-api-key`, {
      headers: {
        'ngrok-skip-browser-warning': 'true',
        'Content-Type': 'application/json',
        'token': localStorage.getItem('token'),
      },
      data: { id },
    });
    toast.success(response.data.message);
    return response.data;
  } catch (error) {
    if (error.response) {
      toast.error(error.response.data.message || "Something went wrong.");
      throw new Error(error.response.data);
    } else {
      toast.error("An unexpected error occurred.");
      throw new Error("No response received");
    }
  }
};

export const getProfile = () => {
  return new Promise((resolve, reject) => {
    axios
      .get(`${API_URL}get-profile`, {
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'Content-Type': 'application/json',
          'token': localStorage.getItem('token'),
        },
      })
      .then((response) => {
        // toast.success(response.data.message);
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


export const updateProfile = (userData) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}update-profile`, userData, {
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'Content-Type': 'application/json',
          'token': localStorage.getItem('token'),
        },
      })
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


export const changePassword = (userData) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}change-password`, userData, {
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



export const uploadImage = (payload) => {
  return new Promise((resolve, reject) => {
    axios
    .post(`${API_URL}assets-upload`, payload, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((response) => {
        // toast.success(response.data.message);
        console.log(response, "responseresponse")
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

export const getVenderHistory = () => {
  return new Promise((resolve, reject) => {
    axios
      .get(`${API_URL}vendor_history`, {
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'Content-Type': 'application/json',
          'token': localStorage.getItem('token'),
        },
      })
      .then((response) => {
        // Transform and sort data if successful
        if (response.data.status) {
     
          resolve(response.data); // Resolve with transformed data
        } else {
          reject(response.data.message || "Failed to fetch data"); // Reject with API error message
        }
      })
      .catch((error) => {
        // Handle axios errors
        if (error.response) {
          reject(error.response.data.message || "API Error"); // Reject with API error response
        } else if (error.request) {
          reject("No response received from the server"); // Reject with network error
        } else {
          reject(error.message || "An unknown error occurred"); // Reject with any other errors
        }
      });
  });
};


export const deviceBreakdown = (payload) => {
  return new Promise((resolve, reject) => {
    axios
    .get(`${API_URL}device-breakdown`, {

        headers: { 
          'ngrok-skip-browser-warning': 'true',
          'Content-Type': 'application/json',
         'token': localStorage.getItem('token'),
        
        },
      })
      .then((response) => {
        // toast.success(response.data.message);
        console.log(response, "responseresponse")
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


export const fetchUserAnalytics = (payload) => {
  return new Promise((resolve, reject) => {
    axios
    .get(`${API_URL}user-analytics`, {
        headers: { 
          'ngrok-skip-browser-warning': 'true',
          'Content-Type': 'application/json',
          'token': localStorage.getItem('token'),
        
        },
      })
      .then((response) => {
        // toast.success(response.data.message);
        console.log(response, "responseresponse")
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