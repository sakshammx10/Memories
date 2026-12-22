import axios from "axios";

// Create an Axios instance pointing to our backend
const API = axios.create({ baseURL: "http://localhost:5000" });

// Interceptor — runs before EVERY request
// Automatically attaches the JWT token from localStorage to the Authorization header
API.interceptors.request.use((req) => {
  if (localStorage.getItem("profile")) {
    req.headers.Authorization = `Bearer ${
      JSON.parse(localStorage.getItem("profile")).token
    }`;
  }
  return req;
});

// ─── Posts API calls ─────────────────────────────────────────────────────────
export const fetchPosts = (page) => API.get(`/posts?page=${page}`);
export const createPost = (newPost) => API.post("/posts", newPost);
export const updatePost = (id, updatedPost) => API.patch(`/posts/${id}`, updatedPost);
export const deletePost = (id) => API.delete(`/posts/${id}`);
export const likePost = (id) => API.patch(`/posts/${id}/likePost`);

// ─── Auth API calls ──────────────────────────────────────────────────────────
export const signIn = (formData) => API.post("/user/signin", formData);
export const signUp = (formData) => API.post("/user/signup", formData);
