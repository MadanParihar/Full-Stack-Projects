import express from 'express';
const app = express();
import cors from 'cors';
import mongoose from 'mongoose';
import BlogRoutes from "./routes/BlogRoutes.js";
import BillingRoutes from "./routes/BillingRoutes.js";
import ShoppingRoutes from "./routes/ShoppingRoutes.js";
import UserRoutes from "./routes/UserRoutes.js";


app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/clg_ass")
.then(()=>{console.log("Database Connected")})
.catch((err)=>{console.log("error in Connnection")})

app.use("/blogs",BlogRoutes);
app.use("/billings",BillingRoutes);
app.use("/shopping",ShoppingRoutes);
app.use("/users",UserRoutes);

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})