const { ObjectId } = require("mongodb");
const { getDb } = require("../db");

module.exports = {
  saveRestaurant: async (req, res) => {
    const { userId, restaurantId } = req.body;

    if (!userId || !restaurantId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      const db = getDb();
      const result = await db
        .collection("restaurantSaves")
        .insertOne({ userId, restaurantId });
      res.status(201).json({ _id: result.insertedId, userId, restaurantId });
    } catch (err) {
      console.error("Error saving restaurant:", err);
      res.status(500).json({ error: "Error saving restaurant" });
    }
  },

  unsaveRestaurant: async (req, res) => {
    const { userId, restaurantId } = req.body;

    if (!ObjectId.isValid(restaurantId)) {
      return res.status(400).json({ error: "Invalid restaurant ID" });
    }

    if (!userId || !restaurantId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      const db = getDb();
      const result = await db
        .collection("restaurantSaves")
        .deleteOne({ userId, restaurantId: new ObjectId(restaurantId) });

      if (result.deletedCount === 0) {
        return res.status(404).json({ error: "Restaurant not found" });
      }

      res.status(200).json({ message: "Restaurant unsaved successfully" });
    } catch (err) {
      console.error("Error unsaving restaurant:", err);
      res.status(500).json({ error: "Error unsaving restaurant" });
    }
  },

  getSavedRestaurantByUserId: async (req, res) => {
    const userId = Number(req.params.userId);

    if (!Number.isInteger(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    try {
      const db = getDb();
      const savedRestaurants = await db
        .collection("restaurantSaves")
        .find({ userId })
        .toArray();

      res.status(200).json(savedRestaurants);
    } catch (err) {
      console.error("Error fetching saved restaurants by user:", err);
      res.status(500).json({ error: "Error retrieving saved restaurants" });
    }
  },
};
