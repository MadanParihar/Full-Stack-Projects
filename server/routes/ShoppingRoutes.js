import Shopping from "../models/Shopping.js";
import express from "express"
const router = express.Router();


router.get("/", async (req,res)=>{
    try{
        const data = await Shopping.find();
        res.json(data);
    }catch(err)
    {
        console.error(err);
    }
})


router.post("/", async (req,res)=>{
    try{
        const newData = new Shopping(req.body);
        await newData.save();
        res.json(newData);
    }catch(err)
    {
        console.error(err);
    }
})


export default router;