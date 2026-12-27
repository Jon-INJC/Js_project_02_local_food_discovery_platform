//analyticsEventRoutes.js
const { Router } = require("express");
const {
  getAnalyticsEvents,
  getAnalyticsEventById,
  getAnalyticsEventsByRestaurantId,
  getRecentMenuItems,
} = require("../controllers/analyticsEventsController");

const analyticsEventRoutes = Router();

analyticsEventRoutes.get("/analyticsEvents", getAnalyticsEvents);
analyticsEventRoutes.get("/analyticsEvents/recent-menu-items", getRecentMenuItems);
analyticsEventRoutes.get(
  "/analyticsEvents/restaurant/:restaurantId",
  getAnalyticsEventsByRestaurantId,
);
analyticsEventRoutes.get("/analyticsEvents/:id", getAnalyticsEventById);

module.exports = analyticsEventRoutes;
