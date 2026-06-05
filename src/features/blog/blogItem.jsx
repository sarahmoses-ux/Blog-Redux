import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addComment, deleteBlog, likeBlog, repostBlog, shareBlog } from './blogSlice';
import BlogForm from './blogForm.jsx';

const BlogItem = ({ blog }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [comment, setComment] = useState('');
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteBlog(blog.id));
  };

  const handleAddComment = (event) => {
    event.preventDefault();
    if (!comment.trim()) return;

    dispatch(addComment(blog.id, comment.trim()));
    setComment('');
  };

  return (
    <article className="blog-card">
      {isEditing ? (
        <>
          <div className="blog-card-header">
            <div>
              <p className="blog-card-label">Editing</p>
              <h3>{blog.title}</h3>
            </div>
          </div>
          <BlogForm existingBlog={blog} onSave={() => setIsEditing(false)} />
        </>
      ) : (
        <>
          <div className="blog-card-header">
            <div>
              <p className="blog-card-label">Draft</p>
              <h3>{blog.title}</h3>
            </div>
            <div className="blog-card-actions">
              <button className="ghost-button" onClick={() => setIsEditing(true)}>Edit</button>
              <button className="danger-button" onClick={handleDelete}>Delete</button>
            </div>
          </div>
          {blog.images?.length > 0 && (
            <div className="blog-gallery">
              {blog.images.map((image) => (
                <figure className="blog-gallery-item" key={image.id}>
                  <img src={image.src} alt={image.name} />
                </figure>
              ))}
            </div>
          )}

          {blog.stickers?.length > 0 && (
            <div className="sticker-row">
              {blog.stickers.map((sticker) => (
                <img className="sticker-badge" key={sticker.id} src={sticker.src} alt={sticker.name} />
              ))}
            </div>
          )}

          <p className="blog-card-copy">{blog.content}</p>

          <div className="engagement-bar">
            <button className="engagement-button" onClick={() => dispatch(likeBlog(blog.id))} type="button">
              Like
              <span>{blog.likes ?? 0}</span>
            </button>
            <button className="engagement-button" onClick={() => dispatch(shareBlog(blog.id))} type="button">
              Share
              <span>{blog.shares ?? 0}</span>
            </button>
            <button className="engagement-button" onClick={() => dispatch(repostBlog(blog.id))} type="button">
              Repost
              <span>{blog.reposts ?? 0}</span>
            </button>
          </div>

          <div className="comment-panel">
            <div className="comment-panel-header">
              <p className="blog-card-label">Comments</p>
              <span>{blog.comments?.length ?? 0}</span>
            </div>

            <form className="comment-form" onSubmit={handleAddComment}>
              <input
                className="comment-input"
                onChange={(event) => setComment(event.target.value)}
                placeholder="Add a comment"
                type="text"
                value={comment}
              />
              <button className="ghost-button" type="submit">Post</button>
            </form>

            {blog.comments?.length > 0 ? (
              <div className="comment-list">
                {blog.comments.map((entry) => (
                  <div className="comment-item" key={entry.id}>
                    {entry.message}
                  </div>
                ))}
              </div>
            ) : (
              <p className="comment-empty">No comments yet.</p>
            )}
          </div>
        </>
      )}
    </article>
  );
};

export default BlogItem;

