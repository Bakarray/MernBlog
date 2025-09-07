import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

// User Authentication
export const register = (username, email, password) =>
  API.post("/users/register", { username, email, password });
export const login = (email, password) =>
  API.post("/users/login", { email, password });
export const logout = () => API.get("/users/logout");
export const getProfile = () => API.get("/users/profile");

// Blog Posts
export const getPosts = () => API.get("/posts");
export const getPostById = (id) => API.get("/posts/" + id);
export const createPost = (postData) => API.post("/posts", postData);
export const updatePost = (id, postData) => API.put("/posts" + id, postData);
export const deletePost = (id) => API.get("/posts/" + id);
