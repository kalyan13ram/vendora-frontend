import axios from "axios";

const API = "https://vendora-backend-2-5r0m.onrender.com/api/user";

export const getProjects = () => {
  return axios.get(API + "/projects");
};
