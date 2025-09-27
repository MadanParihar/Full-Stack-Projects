import React from "react";
import axios from "axios";
import { useState } from "react";

function UserForm()
{

    let API_URL = "http://localhost:3000/users";

    const [formData, setFormData] = useState({
        name:"",
        email:"",
        age:"",
    })

    const handleChange= (e)=>{
        setFormData((prev)=>({ ...prev, [e.target.name]:e.target.value }));
    }

    const handleSubmit= async (e)=>{
        e.preventDefault();
        try{
            await axios.post(API_URL,formData);
            setFormData({
                name:"",
                email:"",
                age:"",
            });
            console.log("After reset:", formData);
        }catch(err){
            console.error(err);
        }   
    }


    return (
        <>
            <form onSubmit={handleSubmit} className="container mt-4">
                <h1>INSERT DATA</h1>
                Name: <input type="text" name="name" value={formData.name} onChange={handleChange} />
                <br /><br />
                Email: <input type="email" name="email" value={formData.email} onChange={handleChange}/>
                <br /><br />
                Age: <input type="number" name="age" value={formData.age} onChange={handleChange}/>
                <br /><br />
                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default UserForm;