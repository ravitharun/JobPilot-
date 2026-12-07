
import axios from "axios";
let url = import.meta.env.VITE_SERVER_API

alert(url)

const api = axios.create({
    baseURL: url,
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;