import mongoose from "mongoose";

const resturentSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    address:{
        type:String 
    },
    Image:{
         type:String
    },
    owner:{
        type: mongoose.Schema.Types.ObjectId, ref: "User"
    },
    isOpen:{
        type:Boolean,default:true
    }
},{
        timestamps:true
    });


    export default mongoose.model("Resturent", resturentSchema);