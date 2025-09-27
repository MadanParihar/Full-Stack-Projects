// features/blogSlice.jsx
import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:3000/blogs"; // Change if needed

const initialState = {
  items: [],
  error: null,
  selectedCategory: "All", // 🔹 NEW
};

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setError: (state, action) => {
      state.error = action.payload;
    },
    setBlogs: (state, action) => {
      state.items = action.payload;
    },
    addBlogSuccess: (state, action) => {
      state.items.push(action.payload);
    },
    deleteBlogSuccess: (state, action) => {
      state.items = state.items.filter((b) => b._id !== action.payload);
    },
    updateBlogSuccess: (state, action) => {
      const idx = state.items.findIndex((b) => b._id === action.payload._id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    setCategory: (state, action) => {
      state.selectedCategory = action.payload; // 🔹 NEW
    },
  },
});

export const {
  setError,
  setBlogs,
  addBlogSuccess,
  deleteBlogSuccess,
  updateBlogSuccess,
  setCategory, // 🔹 export
} = blogSlice.actions;

// ✅ Thunks
export const fetchBlogs = () => async (dispatch) => {
  try {
    const res = await axios.get(API_URL);
    const blogs = res.data.map((b) => ({
      ...b,
      createdBy: b.createdBy || b.author || "Unknown",
      date: b.date ? b.date.slice(0, 10) : new Date().toISOString().slice(0, 10),
    }));
    dispatch(setBlogs(blogs));
  } catch (err) {
    dispatch(setError(err.message));
  }
};

export const addBlog = (blog) => async (dispatch) => {
  try {
    const res = await axios.post(API_URL, blog);
    dispatch(addBlogSuccess(res.data));
  } catch (err) {
    dispatch(setError(err.message));
  }
};

export const deleteBlog = (id) => async (dispatch) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    dispatch(deleteBlogSuccess(id));
  } catch (err) {
    dispatch(setError(err.message));
  }
};

export const editBlog = (id, updatedBlog) => async (dispatch) => {
  try {
    const res = await axios.put(`${API_URL}/${id}`, updatedBlog);
    dispatch(updateBlogSuccess(res.data));
  } catch (err) {
    dispatch(setError(err.message));
  }
};

export default blogSlice.reducer;
