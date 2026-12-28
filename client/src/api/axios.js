import axios from "axios";

const API = axios.create({
    baseURL: "https://medicine-reminder-u6b6.onrender.com/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export default API;