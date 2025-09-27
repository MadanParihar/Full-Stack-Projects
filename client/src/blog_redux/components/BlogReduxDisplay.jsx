// components/BlogReduxDisplay.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogs, deleteBlog, setCategory } from "../features/blogSlice";
import BlogReduxEdit from "./BlogReduxEdit";

function BlogReduxDisplay() {
  const dispatch = useDispatch();
  const { items: blogs, loading, error, selectedCategory } = useSelector((state) => state.blog);
  const [editingBlog, setEditingBlog] = useState(null);

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  // 🔹 Extract unique categories
  const categories = ["All", ...new Set(blogs.map((b) => b.category || "Uncategorized"))];

  // 🔹 Filter blogs by category
  const filteredBlogs =
    selectedCategory === "All"
      ? blogs
      : blogs.filter((b) => b.category === selectedCategory);

  if (loading) return <div className="alert alert-info">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Blogs</h2>

      {/* 🔹 Category Filter */}
      <div className="mb-3">
        <label className="form-label me-2"><b>Filter by Category:</b></label>
        <select
          className="form-select w-auto d-inline"
          value={selectedCategory}
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="row">
        {filteredBlogs.map((blog) => (
          <div key={blog._id} className="col-md-6 mb-3">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{blog.title}</h5>
                <p className="card-text">{blog.content}</p>
                <p className="mb-1"><b>Category:</b> {blog.category}</p>
                <p className="mb-1"><b>Author:</b> {blog.createdBy}</p>
                <p className="text-muted"><small>{blog.date}</small></p>
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => setEditingBlog(blog)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => dispatch(deleteBlog(blog._id))}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingBlog && (
        <BlogReduxEdit blog={editingBlog} onClose={() => setEditingBlog(null)} />
      )}
    </div>
  );
}

export default BlogReduxDisplay;
