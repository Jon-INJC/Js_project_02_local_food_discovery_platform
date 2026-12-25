const { ObjectId } = require("mongodb");
const { getDb } = require("../db");

module.exports = {
  getmenuCategories: async (req, res) => {
    try {
      const db = getDb();
      const categories = await db.collection("menuCategories").find().toArray();

      if (!categories) {
        return res.status(404).json({ error: "Not catagory found" });
      }

      res.status(200).json(categories);
    } catch (err) {
      console.error("Error fetching catagories :", err);
      res.status(500).json({ error: "Error retrieving catagory" });
    }
  },
  getMenuCategoriesById: async (req, res) => {
    const Id = req.params.id;

    if (!ObjectId.isValid(Id)) {
      return res.status(400).json({ error: "Invalid catagory ID" });
    }

    try {
      const db = getDb();
      const catagory = await db
        .collection("menuCategories")
        .findOne({ _id: new ObjectId(Id) });

      if (!catagory) {
        return res.status(404).json({ error: "Not catagory found" });
      }

      res.status(200).json(catagory);
    } catch (err) {
      console.error("Error fetching catagories by Id:", err);
      res.status(500).json({ error: "Error retrieving catagory" });
    }
  },
  getmenuCategoriesByRestaurantId: async (req, res) => {
    const restaurantId = req.params.restaurantId;

    if (!ObjectId.isValid(restaurantId)) {
      return res.status(400).json({ error: "Invalid restaurant ID" });
    }

    try {
      const db = getDb();
      const catagories = await db
        .collection("menuCategories")
        .find({ restaurantId: new ObjectId(restaurantId) })
        .toArray();

      if (!catagories) {
        return res.status(404).json({ error: "Not catagory found" });
      }

      res.status(200).json(catagories);
    } catch (err) {
      console.error("Error fetching catagories by restaurantId:", err);
      res.status(500).json({ error: "Error retrieving catagories" });
    }
  },
};
