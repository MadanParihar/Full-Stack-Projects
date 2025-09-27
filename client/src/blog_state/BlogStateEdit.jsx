import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios";

function BlogStateEdit()
{

    const {id} = useParams();
    const navigate = useNavigate();
    const [user,setUser] = useState([])

    useEffect(()=>{
        const fetchData= async ()=>{
            try{
                const res = await axios.get(`http://localhost:3000/blogs/${id}`);
                const blog = res.data;
                blog.date = blog.date ? blog.date.split("T")[0] : "";
                setUser(blog);
            }catch(err)
            {
                console.error(err);
            }
        }
        fetchData();
    },[])

    const handleUpdate = (e)=>
    {
        e.preventDefault();
        try{
            axios.put(`http://localhost:3000/blogs/${id}`,user);
            alert("Record Updated");
            navigate("/display")
        }catch(err)
        {
            console.error(err);
        }
    }


    const handleChange = (e) =>{
        setUser((prev)=>({...prev, [e.target.name]: e.target.value}))
    }


    return (
        <>
            <form onSubmit={handleUpdate}>
                <input type="text" name="title" placeholder="Title" id="title" className="form-control" onChange={handleChange} value={user.title} /><br /><br />
                <input type="text" name="content" placeholder="Content" id="content" className="form-control" onChange={handleChange} value={user.content} /><br /><br />
                <input type="text" name="category" placeholder="Category" id="category" className="form-control" onChange={handleChange} value={user.category} /><br /><br />
                <input type="text" name="createdBy" placeholder="Created By" id="createdBy" className="form-control" onChange={handleChange} value={user.createdBy} /><br /><br />
                <input type="date" name="date" id="date" onChange={handleChange} className="form-control" value={user.date} /><br /><br />
                <button className="btn btn-primary">Update</button>
            </form>
        </>
    )
}

export default BlogStateEdit;