import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addBlog } from "../features/blogSlice";

function BlogReduxForm() {
  const [blog, setBlog] = useState({
    title: "",
    content: "",
    category: "",
    createdBy: "",
    date: "",
  });

  const dispatch = useDispatch();

  const handleChange = (e) => {
    setBlog((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!blog.title?.trim() || !blog.content?.trim()) return;
    dispatch(addBlog(blog));
    setBlog({ title: "", content: "", category: "", createdBy: "", date: "" });
  };

  return (
    <div className="container my-4">
      <h2 className="mb-3">Add Blog</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          className="form-control mb-2"
          value={blog.title}
          onChange={handleChange}
        />
        <textarea
          name="content"
          placeholder="Content"
          className="form-control mb-2"
          rows={4}
          value={blog.content}
          onChange={handleChange}
        />
        <input
          name="category"
          placeholder="Category"
          className="form-control mb-2"
          value={blog.category}
          onChange={handleChange}
        />
        <input
          name="createdBy"
          placeholder="Created By"
          className="form-control mb-2"
          value={blog.createdBy}
          onChange={handleChange}
        />
        <input
          type="date"
          name="date"
          className="form-control mb-3"
          value={blog.date}
          onChange={handleChange}
        />
        <button className="btn btn-primary">Insert Data</button>
      </form>
    </div>
  );
}

export default BlogReduxForm;
