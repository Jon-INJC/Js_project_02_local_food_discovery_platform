//menuItemRoutes.js
const { Router } = require("express");
const multer = require("multer");
const {
  getMenuItems,
  getrestaurantMenuItem,
  setMenuItem,
} = require("../controllers/menuItemController");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const menuItemRouter = Router();

menuItemRouter.get("/menu-items/:menuItemId", getMenuItems);
menuItemRouter.get("/menu-items/restaurant/:restaurantId", getrestaurantMenuItem);
menuItemRouter.post("/menu-items", upload.single("image"), setMenuItem);

module.exports = menuItemRouter;