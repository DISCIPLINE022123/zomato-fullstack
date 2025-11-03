import jwt from "jsonwebtoken"
import User from "../models/userModel.js"

//🧠 Middleware: check if user is logged in or not

export const protect = async (req, res, next)=>{

    try {
        
                // Token nikal lo 

        const token = req.cookies.token;

            // Agar token nahi mila
if(!token){
    return res.status(401).json({message:"Not authorized, please login"});
}


     //token varify
        const decoded= jwt.verify(token, process.env.JWT_SECRET);

          // Token me se user ka ID milta hai → us user ko find karo
    const user = await User.findById(decoded.id).select("-password");

        // Agar user nahi mila
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

     // User mil gaya → req.user me save karo
    req.user = user;

      next();
            // Token me se user ka ID milta hai → us user ko find karo

    } catch (error) {
            res.status(401).json({ message: "Invalid or expired token" });

        
    }
}