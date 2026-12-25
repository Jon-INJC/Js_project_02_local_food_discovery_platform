const express = require("express");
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
} = require("./controllers/restaurantController");
const {
  getMenuItems,
  getrestaurantMenuItem,
  setMenuItem,
} = require("./controllers/menuItemController");
const {
  getAnalyticsEvents,
  getAnalyticsEventById,
  getAnalyticsEventsByRestaurantId,
  getRecentMenuItems,
} = require("./controllers/analyticsEventsController");
const {
  getReviews,
  getReviewsById,
  getReviewsByUserId,
  getReviewsByRestaurantId,
} = require("./controllers/reviewController");
const {
  saveRestaurant,
  unsaveRestaurant,
  getSavedRestaurantByUserId,
} = require("./controllers/restaurantSaveController");
const {
  getMenuItemLikes,
  likeMenuItem,
  unlikeMenuItem,
  getMenuItemLikesByUserId,
  getMenuItemLikesByMenuItemId,
} = require("./controllers/menuItemLikesController");
const {
  getCuratedCollections,
} = require("./controllers/curatedCollectionsController");
const { getmenuCategoriesByRestaurantId, getMenuCategoriesById, getmenuCategories } = require("./controllers/menuCategoriesController")
const { connectToDb } = require("./db");

const app = express();
app.use(express.json());
const port = 5000;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const uploadFields = upload.fields([
  { name: "logo", maxCount: 1 },
  { name: "coverImage", maxCount: 1 },
]);

connectToDb((err) => {
  if (!err) {
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  }
});

//restaurant routes
app.get("/restaurants", getRestaurants);
app.get("/searchRestaurent", searchRestaurant)
app.get("/restaurants/featured", getFeaturedRestaurants);
app.post("/restaurants", uploadFields, createRestaurant);
app.get("/restaurants/owner/:ownerId", getRestaurantByOwnerId);
app.get("/restaurants/:id", getRestaurantById);
app.put("/restaurants/:id", updateRestaurant);
app.delete("/restaurants/:id", deleteRestaurant);



//menu item routes
app.get("/menu-items/:menuItemId", getMenuItems);
app.get("/menu-items/restaurant/:restaurantId", getrestaurantMenuItem);
app.post("/menu-items", upload.single("image"), setMenuItem);

//analytics events routes
app.get("/analyticsEvents", getAnalyticsEvents);
app.get("/analyticsEvents/recent-menu-items", getRecentMenuItems);
app.get(
  "/analyticsEvents/restaurant/:restaurantId",
  getAnalyticsEventsByRestaurantId,
);
app.get("/analyticsEvents/:id", getAnalyticsEventById);

//review routes
app.get("/reviews", getReviews);
app.get("/reviews/:id", getReviewsById);
app.get("/reviews/restaurant/:restaurantId", getReviewsByRestaurantId);
app.get("/reviews/user/:userId", getReviewsByUserId);

//restaurant saves routes
app.post("/restaurantSaves", saveRestaurant);
app.delete("/restaurantSaves", unsaveRestaurant);
app.get("/restaurantSaves/user/:userId", getSavedRestaurantByUserId);

//menu item likes routes
app.get("/menu-item-likes", getMenuItemLikes);
app.post("/menu-item-likes", likeMenuItem);
app.delete("/menu-item-likes", unlikeMenuItem);
app.get("/menu-item-likes/user/:userId", getMenuItemLikesByUserId);
app.get("/menu-item-likes/menu-item/:menuItemId", getMenuItemLikesByMenuItemId);

//curated collections routes
app.get("/curatedCollections", getCuratedCollections);

//menu catgory routes
app.get("/menuCategories", getmenuCategories)
app.get("/menuCategories/restaurant/:restaurantId", getmenuCategoriesByRestaurantId);
app.get("/menuCategories/:id", getMenuCategoriesById);

module.exports = app;
