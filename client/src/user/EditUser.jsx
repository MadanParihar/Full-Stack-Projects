import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router";


function EditUser() {

    const {id} = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState([]);

    useEffect(() => {

        const fetchData = async () => {
            try { 
                const res = await axios.get(`http://localhost:3000/users/${id}`);
                setFormData(res.data);
            } catch (err) {
                console.error(err)
            }
        }
        fetchData();

    }, []);


    const handleUpdate = async (e) => {
        e.preventDefault();
        try{
            await axios.put(`http://localhost:3000/users/${id}`,formData);
            navigate("/displayuser");
        }catch(err)
        {
            console.error(err)
        }

    }


    const handleChange = (e)=>{
        setFormData((prev)=>({ ...prev, [e.target.name]: e.target.value }));
    }


    return (
        <>
            <form onSubmit={handleUpdate} className="container mt-4">
                <h1>EDIT DATA</h1>
                Name: <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} />
                <br /><br />
                Email: <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} />
                <br /><br />
                Age: <input type="number" name="age" id="age" value={formData.age} onChange={handleChange} />
                <br /><br />
                <button type="submit">Update</button> &nbsp;&nbsp;&nbsp;
                <button type="submit" onClick={()=>{navigate("/display")}}>Cancel</button>
            </form>
        </>
    )
}

export default EditUser;