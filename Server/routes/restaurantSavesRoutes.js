//restaurantSavesRoutes.js
const { Router } = require("express");
const {
  saveRestaurant,
  unsaveRestaurant,
  getSavedRestaurantByUserId,
} = require("../controllers/restaurantSaveController");

const restaurantSavesRoutes = Router();

restaurantSavesRoutes.post("/restaurantSaves", saveRestaurant);
restaurantSavesRoutes.delete("/restaurantSaves", unsaveRestaurant);
restaurantSavesRoutes.get("/restaurantSaves/user/:userId", getSavedRestaurantByUserId);

module.exports = restaurantSavesRoutes;