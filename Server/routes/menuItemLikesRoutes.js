//menuItemLikesRoutes.js
const { Router } = require("express");
const {
  getMenuItemLikes,
  likeMenuItem,
  unlikeMenuItem,
  getMenuItemLikesByUserId,
  getMenuItemLikesByMenuItemId,
} = require("../controllers/menuItemLikesController");

const menuItemLikesRoutes = Router();

menuItemLikesRoutes.get("/menu-item-likes", getMenuItemLikes);
menuItemLikesRoutes.post("/menu-item-likes", likeMenuItem);
menuItemLikesRoutes.delete("/menu-item-likes", unlikeMenuItem);
menuItemLikesRoutes.get("/menu-item-likes/user/:userId", getMenuItemLikesByUserId);
menuItemLikesRoutes.get("/menu-item-likes/menu-item/:menuItemId", getMenuItemLikesByMenuItemId);

module.exports = menuItemLikesRoutes;