import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true},
    age: Number,
}, {timestamps:true});

export default mongoose.model('User',userSchema);
