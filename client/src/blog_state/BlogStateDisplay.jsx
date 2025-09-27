import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

function BlogStateDisplay() {
  const [data, setData] = useState([]);
  const [cat, setCat] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/blogs");
        setData(res.data);

        const categories = [...new Set(res.data.map((item) => item.category))];
        setCat(categories);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/blogs/${id}`);
      alert("Data deleted");
      setData(data.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredData =
    selectedCategory === "All"
      ? data
      : data.filter((item) => item.category === selectedCategory);

  return (
    <div className="container">
      <h1 className="my-5 text-center">Blogs</h1>

      {/* Category Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link ${
                    selectedCategory === "All" ? "fw-bold text-warning" : ""
                  }`}
                  onClick={() => setSelectedCategory("All")}
                >
                  All
                </button>
              </li>

              {cat.map((c, index) => (
                <li className="nav-item" key={index}>
                  <button
                    className={`nav-link btn btn-link ${
                      selectedCategory === c ? "fw-bold text-warning" : ""
                    }`}
                    onClick={() => setSelectedCategory(c)}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Blog Cards */}
      <div className="row">
        {filteredData.map((blog, index) => (
          <div key={blog._id} className="col-md-6 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">{blog.title}</h5>
                <p className="card-text">{blog.content}</p>
                <p className="mb-1"><b>Category:</b> {blog.category}</p>
                <p className="mb-1"><b>Author:</b> {blog.createdBy}</p>
                <p className="text-muted">
                  <small>{blog.date}</small>
                </p>
              </div>
              <div className="card-footer d-flex justify-content-between">
                <Link
                  to={`/edit/${blog._id}`}
                  className="btn btn-warning btn-sm"
                >
                  Edit
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(blog._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="alert alert-info text-center">No blogs found</div>
      )}
    </div>
  );
}

export default BlogStateDisplay;
