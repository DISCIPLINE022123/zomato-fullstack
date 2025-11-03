import express from "express"
import { authorizeRoles } from "../middleware/roleMiddleware.js";

import {
    getAllRestaurants,
    deleteRestaurant,
    getRestaurantsById,
    getMenuItems,
    addMenuItem,
    createRestaurant,
    updateRestaurant
} from "../controllers/restaurantController.js"
const route= express.Router();



route.get("/", getAllRestaurants);
route.get("/:id", getRestaurantsById);
route.post("/",authorizeRoles("owner", "admin"), createRestaurant);
route.put("/:id",authorizeRoles("owner", "admin"),updateRestaurant);
route.delete("/:id",authorizeRoles("owner", "admin"),deleteRestaurant);



//menu crud
route.get("/:restaurantId/menu",getMenuItems);
route.post("/:restaurantId/menu",authorizeRoles("owner", "admin"),addMenuItem);

export default route;