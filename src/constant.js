const prod = {
    url: {
         API_URL: ` http://localhost:3000/api/v1/`,
        IMAGE_UPLOAD : "http://10.8.18.202:8503/"
    }
}

const dev = {
    url: {
        // API_URL: `http://10.8.18.130:6969/`,
        API_URL:`http://10.8.23.59:6969/`,   // gaganpreet kaur ip 
        
        IMAGE_UPLOAD : `http://10.8.23.59:2000/`
    }
}

export const config = import.meta.env.REACT_APP_SECRET_NAME === "true" ? dev : dev;
