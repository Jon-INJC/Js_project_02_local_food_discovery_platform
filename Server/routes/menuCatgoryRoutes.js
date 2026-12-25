//menuCatgoryRoutes.js
const { Router } = require("express");
const {
  getmenuCategoriesByRestaurantId,
  getMenuCategoriesById,
  getmenuCategories,
} = require("../controllers/menuCategoriesController");

const menuCatgoryRoutes = Router();

menuCatgoryRoutes.get("/menuCategories", getmenuCategories);
menuCatgoryRoutes.get(
  "/menuCategories/restaurant/:restaurantId",
  getmenuCategoriesByRestaurantId,
);
menuCatgoryRoutes.get("/menuCategories/:id", getMenuCategoriesById);

module.exports = menuCatgoryRoutes;
