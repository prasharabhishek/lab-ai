import axios from "axios";

import { config } from "../../../constant";
import { toast } from "react-toastify";

let API_URL = config.url.API_URL
let IMAGE_UPLOAD = config.url.IMAGE_UPLOAD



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


// export const deleteKey = (id) => {
//   return new Promise((resolve, reject) => {
//     axios
//       .delete(`${API_URL}delete-api-key`, {
//         headers: {
//           'Content-Type': 'application/json',
//           'token': localStorage.getItem('token'),
//         },  
//         data: { id }, // Include the ID in the body as per your API
//       })
//       .then((response) => {
//         toast.success(response.data.message);
//         resolve(response.data);
//       })
//       .catch((error) => {
//         if (error.response) {
//           reject(error.response.data);
//         } else if (error.request) {
//           reject("No response received");
//         } else {
//           reject(error.message);
//         }
//       });
//   });
// }

export const getProfile = () => {
  return new Promise((resolve, reject) => {
    axios
      .get(`${API_URL}get-profile`, {
        headers: {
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

export const updateProfileImage = (payload) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`${API_URL}assets-upload`, payload, {
        headers: { "Content-Type": "multipart/form-data" },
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