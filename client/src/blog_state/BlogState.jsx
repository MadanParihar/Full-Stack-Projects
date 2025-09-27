import React from "react";
import axios from "axios";
import { useState } from "react";

function BlogState()
{

    const [blog,setBlog] = useState({
        title:"",
        content:"",
        category:"",
        createdBy:"",
        date:"",
    });

    const handleChange = (e) =>{
        setBlog((prev)=>({...prev, [e.target.name]: e.target.value}))
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();
        try{
            await axios.post("http://localhost:3000/blogs",blog);
            alert("Data Inserted");
            setBlog({
                title:"",
                content:"",
                category:"",
                createdBy:"",
                date:"",
            });
        }catch(err)
        {
            console.error(err);
        }
    }


    return (
        <>
            <div className="container mt-6">
                <h1 className="my-5">Insert Data using Blog State</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" placeholder="Title" id="title" className="form-control" onChange={handleChange} value={blog.title} /><br /><br />
                <input type="text" name="content" placeholder="Content" id="content" className="form-control" onChange={handleChange} value={blog.content} /><br /><br />
                <input type="text" name="category" placeholder="Category" id="category" className="form-control" onChange={handleChange} value={blog.category} /><br /><br />
                <input type="text" name="createdBy" placeholder="Created By" id="createdBy" className="form-control" onChange={handleChange} value={blog.createdBy} /><br /><br />
                <input type="date" name="date" id="date" onChange={handleChange} className="form-control" value={blog.date} /><br /><br />
                <button className="btn btn-primary">Insert Data</button>
            </form>
            </div>
        </>
    )
}

export default BlogState;