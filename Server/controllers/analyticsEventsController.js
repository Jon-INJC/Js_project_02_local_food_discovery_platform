const { ObjectId } = require("mongodb");
const { getDb } = require("../db");

module.exports = {
  getAnalyticsEvents: async (req, res) => {
    try {
      const db = getDb();
      const analyticsEvents = await db
        .collection("analyticsEvents")
        .find()
        .toArray();
      res.status(200).json(analyticsEvents);
    } catch (err) {
      console.error("Error fetching analytics events:", err);
      res.status(500).json({ error: "Error retrieving analytics events" });
    }
  },

  getAnalyticsEventById: async (req, res) => {
    const eventId = req.params.id;

    if (!ObjectId.isValid(eventId)) {
      return res.status(400).json({ error: "Invalid event ID" });
    }

    try {
      const db = getDb();
      const analyticsEvent = await db
        .collection("analyticsEvents")
        .findOne({ _id: new ObjectId(eventId) });

      if (!analyticsEvent) {
        return res.status(404).json({ error: "Analytics event not found" });
      }

      res.status(200).json(analyticsEvent);
    } catch (err) {
      console.error("Error fetching analytics event by ID:", err);
      res.status(500).json({ error: "Error retrieving analytics event" });
    }
  },

  getAnalyticsEventsByRestaurantId: async (req, res) => {
    const restaurantId = req.params.restaurantId;

    if (!ObjectId.isValid(restaurantId)) {
      return res.status(400).json({ error: "Invalid restaurant ID" });
    }

    try {
      const db = getDb();
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const analyticsEvents = await db
        .collection("analyticsEvents")
        .find({
          restaurantId: new ObjectId(restaurantId),
          createdAt: { $gte: thirtyDaysAgo },
        })
        .toArray();

      res.status(200).json(analyticsEvents);
    } catch (err) {
      console.error("Error fetching analytics events by restaurant ID:", err);
      res.status(500).json({ error: "Error retrieving analytics events" });
    }
  },

  getRecentMenuItems: async (req, res) => {
    try {
      const db = getDb();
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      const recentItems = await db
        .collection("analyticsEvents")
        .find({
          eventType: "menu_item_view",
          createdAt: { $gte: sevenDaysAgo },
        })
        .toArray();

      res.status(200).json(recentItems);
    } catch (err) {
      console.error("Error fetching recent menu items:", err);
      res.status(500).json({ error: "Error retrieving recent menu items" });
    }
  },
};
