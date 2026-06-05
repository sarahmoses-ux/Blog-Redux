import React from 'react';
import { useSelector } from 'react-redux';
import BlogItem from './blogItem.jsx';

const BlogList = () => {
  const blogs = useSelector((state) => state.blog.blogs);

  if (blogs.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-title">No blog posts yet</p>
        <p className="empty-copy">Create your first draft from the form on the left.</p>
      </div>
    );
  }

  return (
    <div className="blog-list">
      {blogs.map((blog) => (
        <BlogItem key={blog.id} blog={blog} />
      ))}
    </div>
  );
};

export default BlogList;

