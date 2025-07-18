import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "https://campus-cuisine-server.vercel.app",
    headers: {
        "Content-Type": "application/json"
    }
}) 