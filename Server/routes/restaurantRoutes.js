//restaurantRoutes.js
const { Router } = require("express");
const multer = require("multer");
const {
  getRestaurants,
  getRestaurantById,
  getRestaurantByOwnerId,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  getFeaturedRestaurants,
  searchRestaurant,
} = require("../controllers/restaurantController");

const RestaurantRouter = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const uploadFields = upload.fields([
  { name: "logo", maxCount: 1 },
  { name: "coverImage", maxCount: 1 },
]);

RestaurantRouter.get("/restaurants", getRestaurants);
RestaurantRouter.get("/searchRestaurent", searchRestaurant)
RestaurantRouter.get("/restaurants/featured", getFeaturedRestaurants);
RestaurantRouter.post("/restaurants", uploadFields, createRestaurant);
RestaurantRouter.get("/restaurants/owner/:ownerId", getRestaurantByOwnerId);
RestaurantRouter.get("/restaurants/:id", getRestaurantById);
RestaurantRouter.put("/restaurants/:id", updateRestaurant);
RestaurantRouter.delete("/restaurants/:id", deleteRestaurant);

module.exports = RestaurantRouter;