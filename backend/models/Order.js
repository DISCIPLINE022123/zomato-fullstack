import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({


    costomer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },

    restaurant:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Restaurant",
         required:true,
    },


    items:[
        {
            menuItem:{
                type:mongoose.Schema.Types.ObjectId, ref:"MenuItem",
            },
            quantity:{type:Number, required:true, min :1},
        }
    ],


    totalAmount:{type:Number, required:true},

    status:{
     type: String,
      enum: ["pending", "preparing", "delivered", "cancelled"],
      default: "pending",
    }
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;