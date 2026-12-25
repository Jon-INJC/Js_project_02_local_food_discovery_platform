const { ObjectId } = require("mongodb");
const { getDb } = require("../db");

module.exports = {
  getCuratedCollections: async (req, res) => {
    try {
      const db = getDb();
      const collections = await db
        .collection("curatedCollections")
        .find()
        .toArray();
      res.status(200).json(collections);
    } catch (err) {
      console.error("Error fetching curated collections:", err);
      res.status(500).json({ error: "Error retrieving curated collections" });
    }
  },
};
