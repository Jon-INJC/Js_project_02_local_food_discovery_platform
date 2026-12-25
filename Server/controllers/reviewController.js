const { ObjectId } = require("mongodb");
const { getDb } = require("../db");

module.exports = {
  getReviews: async (req, res) => {
    try {
      const db = getDb();
      const reviews = await db.collection("reviews").find().toArray();
      res.status(200).json(reviews);
    } catch (err) {
      console.error("Error fetching reviews:", err);
      res.status(500).json({ error: "Error retrieving reviews" });
    }
  },

  getReviewsById: async (req, res) => {
    const reviewId = req.params.id;

    if (!ObjectId.isValid(reviewId)) {
      return res.status(400).json({ error: "Invalid review ID" });
    }

    try {
      const db = getDb();
      const review = await db
        .collection("reviews")
        .findOne({ _id: new ObjectId(reviewId) });

      if (!review) {
        return res.status(404).json({ error: "Review not found" });
      }

      res.status(200).json(review);
    } catch (err) {
      console.error("Error fetching review by ID:", err);
      res.status(500).json({ error: "Error retrieving review" });
    }
  },

  getReviewsByRestaurantId: async (req, res) => {
    const restaurantIdParam = req.params.restaurantId;

    if (!restaurantIdParam) {
      return res.status(400).json({ error: "Restaurant ID is required" });
    }

    try {
      const db = getDb();
      const restaurantId = new ObjectId(restaurantIdParam);

      const reviews = await db
        .collection("reviews")
        .find({ restaurantId })
        .toArray();

      res.status(200).json(reviews);
    } catch (err) {
      console.error("Error fetching reviews by restaurant ID:", err);
      res.status(500).json({ error: "Error retrieving reviews" });
    }
  },
  getReviewsByUserId: async (req, res) => {
    const userIdParam = req.params.userId;

    if (!userIdParam) {
      return res.status(400).json({ error: "User ID is required" });
    }

    try {
      const db = getDb();
      const userId = isNaN(userIdParam) ? userIdParam : Number(userIdParam);
      const reviews = await db.collection("reviews").find({ userId }).toArray();

      res.status(200).json(reviews);
    } catch (err) {
      console.error("Error fetching reviews by user ID:", err);
      res.status(500).json({ error: "Error retrieving reviews" });
    }
  },
};
