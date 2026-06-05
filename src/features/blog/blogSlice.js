import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    blogs: [],
};

const blogSlice = createSlice(
    {
        name: 'blog',
        initialState,
    reducers: {
        addBlog: {
            reducer(state, action) {
                state.blogs.push(action.payload);
            },
            prepare({ title, content, images = [], stickers = [] }) {
                return {
                    payload: {
                        id: nanoid(),
                        title,
                        content,
                        images,
                        stickers,
                        likes: 0,
                        shares: 0,
                        reposts: 0,
                        comments: [],
                    },
                };
            }
        },
        deleteBlog(state, action) {
            state.blogs = state.blogs.filter(blog => blog.id !== action.payload);
        },
        updateBlog(state, action) {
            const { id, title, content, images = [], stickers = [] } = action.payload;
            const blogToUpdate = state.blogs.find(blog => blog.id === id);
            if (blogToUpdate) {
                blogToUpdate.title = title;
                blogToUpdate.content = content;
                blogToUpdate.images = images;
                blogToUpdate.stickers = stickers;
            }
        },
        likeBlog(state, action) {
            const blog = state.blogs.find((entry) => entry.id === action.payload);
            if (blog) {
                blog.likes = (blog.likes ?? 0) + 1;
            }
        },
        shareBlog(state, action) {
            const blog = state.blogs.find((entry) => entry.id === action.payload);
            if (blog) {
                blog.shares = (blog.shares ?? 0) + 1;
            }
        },
        repostBlog(state, action) {
            const blog = state.blogs.find((entry) => entry.id === action.payload);
            if (blog) {
                blog.reposts = (blog.reposts ?? 0) + 1;
            }
        },
        addComment: {
            reducer(state, action) {
                const { blogId, comment } = action.payload;
                const blog = state.blogs.find((entry) => entry.id === blogId);
                if (blog) {
                    blog.comments = blog.comments ?? [];
                    blog.comments.push(comment);
                }
            },
            prepare(blogId, message) {
                return {
                    payload: {
                        blogId,
                        comment: {
                            id: nanoid(),
                            message,
                        },
                    },
                };
            },
        },
    }
}
);
export const { addBlog, deleteBlog, updateBlog, likeBlog, shareBlog, repostBlog, addComment } = blogSlice.actions;
export default blogSlice.reducer;
