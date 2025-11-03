import mongoose from "mongoose";
import Restaurant from "./Restaurant.js";

const menuItemSchema = new mongoose.Schema({
    restaurant:{
        type: mongoose.Schema.Types.ObjectId, ref:"Restaurant"
    },
    name:{
        type:String, required:true
    },
    price:{
        type:Number, required:true
    },
     category: {
         type:String
     },      // e.g. "Pizza", "Drinks"
     image:{
         type:String
     },
     available:{
         type:Boolean,default:true
     },
     
},{ timestamps: true });


export default mongoose.model("MenuItem", menuItemSchema);