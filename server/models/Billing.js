import mongoose from "mongoose";

const billingSchema = new mongoose.Schema({
    name: {type: String,required: true},
    price: {type: String,required: true}
},{timestamps:true});

export default mongoose.model('Billing',billingSchema);