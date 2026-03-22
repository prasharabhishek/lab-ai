const prod = {
    url: {
         API_URL: ` http://localhost:3000/api/v1/`,
        IMAGE_UPLOAD : "http://10.8.18.202:8503/"
    }
}

const dev = {
    url: {

         API_URL: `https://garfish-select-formerly.ngrok-free.app/`,
        // API_URL:`http://10.8.23.59:6969/`,

        // IMAGE_UPLOAD : `https://garfish-select-formerly.ngrok-free.app/`

        // IMAGE_UPLOAD : `http://10.8.23.59:6969/`

    }
}

export const config = import.meta.env.REACT_APP_SECRET_NAME === "true" ? dev : dev;
