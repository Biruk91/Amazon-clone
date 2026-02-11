import axios from "axios";

const axiosInstance = axios.create({
  // // 1. Local instance of firebase function:-
  // baseURL: "http://127.0.0.1:5001/clone-f2b43/us-central1/api",

  // // 2. Deployed version of amazon server on render.com
  baseURL: "https://amazon-api-deploy-fy2n.onrender.com/",
});

export { axiosInstance };
