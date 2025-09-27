import express from 'express';
import User from '../models/User.js';
const router = express.Router();


//Display All Data
router.get("/", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    }
    catch(err)
    {
        console.error(err)
    }
})


//Insert Data
router.post("/", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).json(user);
    }
    catch(err)
    {
        res.json({error: err.message});
    }
})


//Delete Data
router.delete("/:id", async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
    }
    catch(err)
    {
        console.error(err)
    }
})


//Edit Data
router.put("/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.json(user);
    }
    catch(err)
    {
        console.error(err)
    }
})

//Find Single Data
router.get("/:id", async (req,res)=>{
    try{
        const user = await User.findById(req.params.id);
        res.json(user)
    }catch(err)
    {
        console.error(err);
    }
})


export default router;