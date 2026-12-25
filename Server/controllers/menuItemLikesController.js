const { ObjectId } = require("mongodb");
const { getDb } = require("../db");

module.exports = {
  getMenuItemLikes: async (req, res) => {
    const menuItemId = req.params.menuItemId;

    if (!ObjectId.isValid(menuItemId)) {
      return res.status(400).json({ error: "Invalid menu item ID" });
    }

    try {
      const db = getDb();
      const likes = await db
        .collection("menuItemLikes")
        .find({ menuItemId: new ObjectId(menuItemId) })
        .toArray();

      res.status(200).json(likes);
    } catch (err) {
      console.error("Error fetching menu item likes:", err);
      res.status(500).json({ error: "Error retrieving menu item likes" });
    }
  },

  likeMenuItem: async (req, res) => {
    const { userId, menuItemId } = req.body;

    if (!userId || !menuItemId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      const db = getDb();
      const result = await db
        .collection("menuItemLikes")
        .insertOne({ userId, menuItemId: new ObjectId(menuItemId) });

      res.status(201).json({ _id: result.insertedId, userId, menuItemId });
    } catch (err) {
      console.error("Error liking menu item:", err);
      res.status(500).json({ error: "Error liking menu item" });
    }
  },

  unlikeMenuItem: async (req, res) => {
    const { userId, menuItemId } = req.body;

    if (!userId || !menuItemId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      const db = getDb();
      const result = await db
        .collection("menuItemLikes")
        .deleteOne({ userId, menuItemId: new ObjectId(menuItemId) });

      if (result.deletedCount === 0) {
        return res.status(404).json({ error: "Like not found" });
      }

      res.status(200).json({ message: "Menu item unliked successfully" });
    } catch (err) {
      console.error("Error unliking menu item:", err);
      res.status(500).json({ error: "Error unliking menu item" });
    }
  },

  getMenuItemLikesByUserId: async (req, res) => {
    const userId = Number(req.params.userId);

    if (!Number.isInteger(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    try {
      const db = getDb();
      const likes = await db
        .collection("menuItemLikes")
        .find({ userId })
        .toArray();

      res.status(200).json(likes);
    } catch (err) {
      console.error("Error fetching menu item likes by user:", err);
      res.status(500).json({ error: "Error retrieving menu item likes" });
    }
  },
  getMenuItemLikesByMenuItemId: async (req, res) => {
    const menuItemId = req.params.menuItemId;

    if (!ObjectId.isValid(menuItemId)) {
      return res.status(400).json({ error: "Invalid menu item ID" });
    }

    try {
      const db = getDb();
      const likes = await db
        .collection("menuItemLikes")
        .find({ menuItemId: new ObjectId(menuItemId) })
        .toArray();

      res.status(200).json(likes);
    } catch (err) {
      console.error("Error fetching menu item likes by menu item:", err);
      res.status(500).json({ error: "Error retrieving menu item likes" });
    }
  },
};
