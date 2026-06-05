import { configureStore } from "@reduxjs/toolkit";  
import blogReducer from '../features/blog/blogSlice';




export const store = configureStore({
  reducer: {
    blog: blogReducer, // The "blog" slice of our global state will be managed by blogReducer
  },
});

export default store;

