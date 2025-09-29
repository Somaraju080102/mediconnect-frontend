import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
  headers: {
    "Content-Type": "application/json"
  }
});


// basic interceptor skeleton (expand later for auth)
axiosClient.interceptors.response.use(
res => res,
err => {
// you can add global error handling or toast here
return Promise.reject(err);
}
);


export default axiosClient;