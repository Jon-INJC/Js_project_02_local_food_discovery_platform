const { ObjectId } = require("mongodb");
const { getDb } = require("../db");

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = {
  getRestaurants: async (req, res) => {
    try {
      const db = getDb();
      const restaurants = await db.collection("restaurants").find().toArray();
      res.status(200).json(restaurants);
    } catch (err) {
      console.error("Error fetching restaurants:", err);
      res.status(500).json({ error: "Error retrieving restaurants" });
    }
  },

  getRestaurantById: async (req, res) => {
    const restaurantId = req.params.id;

    if (!ObjectId.isValid(restaurantId)) {
      return res.status(400).json({ error: "Invalid restaurant ID" });
    }

    try {
      const db = getDb();
      const restaurant = await db
        .collection("restaurants")
        .findOne({ _id: new ObjectId(restaurantId) });

      if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
      }

      res.status(200).json(restaurant);
    } catch (err) {
      console.error("Error fetching restaurant by ID:", err);
      res.status(500).json({ error: "Error retrieving restaurant" });
    }
  },

  getRestaurantByOwnerId: async (req, res) => {
    const ownerId = Number(req.params.ownerId);

    if (!Number.isInteger(ownerId)) {
      return res.status(400).json({ error: "Invalid owner ID" });
    }

    try {
      const db = getDb();
      const restaurant = await db
        .collection("restaurants")
        .findOne({ ownerId });

      res.status(200).json(restaurant);
    } catch (err) {
      console.error("Error fetching restaurants by owner:", err);
      res.status(500).json({ error: "Error retrieving restaurants" });
    }
  },

  searchRestaurant: async (req, res) => {
    try {
      const db = getDb();
      const { q, name, category } = req.query;
      const filter = {};

      const searchText = (q || name || "").trim();
      if (searchText) {
        filter.name = { $regex: escapeRegex(searchText), $options: "i" };
      }

      if (category && category.trim()) {
        filter.category = {
          $regex: escapeRegex(category.trim()),
          $options: "i",
        };
      }

      const restaurants = await db
        .collection("restaurants")
        .find(filter)
        .toArray();
      res.status(200).json(restaurants);
    } catch (err) {
      console.error("Error fetching restaurants:", err);
      res.status(500).json({ error: "Error retrieving restaurants" });
    }
  },

  createRestaurant: async (req, res) => {
    try {
      const db = getDb();
      const rawBody = req.body ?? {};
      const newRestaurant = rawBody.json
        ? JSON.parse(rawBody.json)
        : { ...rawBody };

      if (req.files?.logo?.[0]) {
        newRestaurant.logo = `/uploads/${Date.now()}-${req.files.logo[0].originalname}`;
      }

      if (req.files?.coverImage?.[0]) {
        newRestaurant.coverImage = `/uploads/${Date.now()}-${req.files.coverImage[0].originalname}`;
      }

      const result = await db
        .collection("restaurants")
        .insertOne(newRestaurant);
      res.status(201).json({ _id: result.insertedId, ...newRestaurant });
    } catch (err) {
      console.error("Error creating restaurant:", err);
      res.status(500).json({ error: "Error creating restaurant" });
    }
  },

  updateRestaurant: async (req, res) => {
    const restaurantId = req.params.id;

    if (!ObjectId.isValid(restaurantId)) {
      return res.status(400).json({ error: "Invalid restaurant ID" });
    }

    try {
      const db = getDb();
      const result = await db
        .collection("restaurants")
        .updateOne({ _id: new ObjectId(restaurantId) }, { $set: req.body });

      if (result.matchedCount === 0) {
        return res.status(404).json({ error: "Restaurant not found" });
      }

      res
        .status(200)
        .json({ message: `Restaurant with ID: ${restaurantId} updated` });
    } catch (err) {
      console.error("Error updating restaurant:", err);
      res.status(500).json({ error: "Error updating restaurant" });
    }
  },

  deleteRestaurant: async (req, res) => {
    const restaurantId = req.params.id;

    if (!ObjectId.isValid(restaurantId)) {
      return res.status(400).json({ error: "Invalid restaurant ID" });
    }

    try {
      const db = getDb();
      const result = await db
        .collection("restaurants")
        .deleteOne({ _id: new ObjectId(restaurantId) });

      if (result.deletedCount === 0) {
        return res.status(404).json({ error: "Restaurant not found" });
      }

      res
        .status(200)
        .json({ message: `Restaurant with ID: ${restaurantId} deleted` });
    } catch (err) {
      console.error("Error deleting restaurant:", err);
      res.status(500).json({ error: "Error deleting restaurant" });
    }
  },
  getFeaturedRestaurants: async (req, res) => {
    try {
      const db = getDb();
      const featuredRestaurants = await db
        .collection("restaurants")
        .find({ isFeatured: true })
        .toArray();
      res.status(200).json(featuredRestaurants);
    } catch (err) {
      console.error("Error fetching featured restaurants:", err);
      res.status(500).json({ error: "Error retrieving featured restaurants" });
    }
  },
};
