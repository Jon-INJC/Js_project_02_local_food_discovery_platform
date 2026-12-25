//reviewRoutes.js
const { Router } = require("express");
const {
  getReviews,
  getReviewsById,
  getReviewsByUserId,
  getReviewsByRestaurantId,
} = require("../controllers/reviewController");

const reviewRoutes = Router();

reviewRoutes.get("/reviews", getReviews);
reviewRoutes.get("/reviews/:id", getReviewsById);
reviewRoutes.get("/reviews/restaurant/:restaurantId", getReviewsByRestaurantId);
reviewRoutes.get("/reviews/user/:userId", getReviewsByUserId);

module.exports = reviewRoutes;