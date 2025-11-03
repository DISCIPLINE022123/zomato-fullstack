import Restaurant from "../models/Restaurant.js"
import MenuItem from "../models/MenuItem.js";



//get all restaurants
export const getAllRestaurants= async(req, res)=>{
    try {
      const restaurant = await Restaurant.find();
      res.json(restaurant);
    } catch (error) {
          res.status(500).json({ message: error.message });
    }
}


//Get Single restaurants
export const getRestaurantsById =async (req,res)=>{
    try {
            // Restaurant ka ID URL se lo

        const restaurant = await Restaurant.findById(req.params.id);

        
    // Us restaurant ke menu items bhi lao
        const menu =await MenuItem.find({restaurant: req.params.id});

         // Dono ko ek saath send karo
         res.json({ restaurant, menu });
    } catch (error) {
            res.status(500).json({ message: err.message });

    }
}


//// 📌 Create restaurant

export const createRestaurant = async(req, res)=>{
    try {
            // Frontend se restaurant ka data aata hai (name, address, image, etc.)
        const restaurant= await Restaurant.create(req.body);
            res.status(201).json(restaurant);

    } catch (error) {
            res.status(500).json({ message: error.message });

    }
}


// 📌 Update restaurant
export const updateRestaurant= async(req, res)=>{
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if(!restaurant){
            return res.status(404).json({ message: "Restaurant not found" });
        }


        //onl owner and admin change this

        if(restaurant.owner.toString() !== req.user._id.toString() &&  req.user.role !== "admin" ){
                  return res.status(403).json({ message: "Not authorized to update this restaurant" });

        }

        const updated = await Restaurant.findByIdAndUpdate(
            req.params.id,  // kis restaurant ko update karna hai
            req.body,      // kya update karna hai
            { new: true }   // new:true ka matlab updated data return hoga
        )
         res.status(200).json(updated);
    } catch (error) {
            res.status(500).json({ message: error.message });

    }
}



// 📌 Delete restaurant

export const deleteRestaurant = async (req, res)=>{
    try {

        const restaurant = await Restaurant.findById(req.params.id);
          //onl owner and admin change this

        if(restaurant.owner.toString() !== req.user._id.toString() &&  req.user.role !== "admin" ){
                  return res.status(403).json({ message: "Not authorized to update this restaurant" });
        }

        await Restaurant.findByIdAndDelete(req.params.id);
        res.json({message:"Restaurant deleted"});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// 📌 Add menu item
export const addMenuItem = async(req, res)=>{
    try {
        // resturant ka id url se lo
        const{ restaurantId}= req.params;
        
            // Body me user jo data bhejta hai (name, price, description, etc.) use lo

            const newItemData= req.body;

            //    // Naya menu item create karo aur us restaurant ke sath link karo

            const menuItem = await MenuItem.create({
                ...newItemData,
                restaurant:restaurantId, // is restaurant ka reference
            });
             res.status(201).json(menuItem);
    } catch (error) {
            res.status(500).json({ message: error.message });

    }
}

// 📌 Get all menu items of a restaurant

export const getMenuItems = async (req, res)=>{
    try {
        
         const { restaurantId } = req.params;
         const items = await MenuItem.find({ restaurant: restaurantId });
    res.status(200).json(items);

    } catch (error) {
            res.status(500).json({ message: error.message });

    }
}