import axios from "axios";
const productionUrl = "/api";
// console.log(productionUrl);
export const customFetch = axios.create({
  baseURL: productionUrl,
  withCredentials: true,
});

// customFetch.interceptors.request.use((config) => {
//   const user = JSON.parse(localStorage.getItem("user"));
//   if (user?.token) {
//     config.headers.Authorization = `Bearer ${user.token}`;
//   }
//   return config;
// });
