const { ObjectId } = require("mongodb");
const { getDb } = require("../db");

const fs = require("fs").promises;
const path = require("path");

module.exports = {
  getMenuItems: async (req, res) => {
    const { menuItemId } = req.params;

    if (!ObjectId.isValid(menuItemId)) {
      return res.status(400).json({ error: "Invalid menu item ID" });
    }

    try {
      const db = getDb();
      const menuItem = await db
        .collection("menuItems")
        .findOne({ _id: new ObjectId(menuItemId) });

      if (!menuItem) {
        return res.status(404).json({ error: "Menu item not found" });
      }

      return res.status(200).json(menuItem);
    } catch (err) {
      console.error("Error fetching menu item:", err);
      return res.status(500).json({ error: "Error retrieving menu item" });
    }
  },

  getrestaurantMenuItem: async (req, res) => {
    const restaurantId = req.params.restaurantId;

    if (!ObjectId.isValid(restaurantId)) {
      return res.status(400).json({ error: "Invalid restaurant ID" });
    }

    try {
      const db = getDb();
      const items = await db
        .collection("menuItems")
        .find({ restaurantId: new ObjectId(restaurantId) })
        .toArray();

      const totalLikes = calculateTotalLikes(items);
      const todaySpecial = findTodaysSpecial(items);

      res.status(200).json({ items, totalLikes, todaySpecial });
    } catch (err) {
      console.error("Error fetching menu items by restaurant:", err);
      res.status(500).json({ error: "Error retrieving menu items" });
    }
  },
  setMenuItem: async (req, res) => {
    try {
      const db = getDb();
      const rawBody = req.body ?? {};
      const newItem = rawBody.json ? JSON.parse(rawBody.json) : { ...rawBody };

      // Booleans from FormData strings
      if (typeof newItem.isHouseSpecial === "string") {
        newItem.isHouseSpecial = newItem.isHouseSpecial === "true";
      }
      if (typeof newItem.isTodaysSpecial === "string") {
        newItem.isTodaysSpecial = newItem.isTodaysSpecial === "true";
      }

      // Numeric category ID (if your category IDs are numbers; keep as string/ObjectId if yours are strings/ObjectIds)
      if (newItem.categoryId !== undefined && newItem.categoryId !== "") {
        const numericCategoryId = Number(newItem.categoryId);
        if (!Number.isNaN(numericCategoryId)) {
          newItem.categoryId = numericCategoryId;
        }
      }

      if (newItem.price !== undefined && newItem.price !== "") {
        const numericPrice = Number(newItem.price);
        if (!Number.isNaN(numericPrice)) {
          newItem.price = numericPrice;
        }
      }

      if (newItem.restaurantId !== undefined && newItem.restaurantId !== "") {
        const numericRestaurantId = new ObjectId(newItem.restaurantId);
        if (ObjectId.isValid(numericRestaurantId)) {
          newItem.restaurantId = numericRestaurantId;
        }
      }

      if (req.file) {
        const fileName = `${Date.now()}-${req.file.originalname}`;
        newItem.image = `/uploads/${fileName}`;
        await saveImageToDisk(req.file, fileName);
      }

      // Normalize booleans if coming from FormData strings
      if (typeof newItem.isHouseSpecial === "string") {
        newItem.isHouseSpecial = newItem.isHouseSpecial === "true";
      }
      if (typeof newItem.isTodaysSpecial === "string") {
        newItem.isTodaysSpecial = newItem.isTodaysSpecial === "true";
      }

      const result = await db.collection("menuItems").insertOne(newItem);

      res.status(201).json({
        message: "Menu item added successfully!",
        itemId: result.insertedId,
      });
    } catch (err) {
      console.error("Error adding menu item:", err);
      res.status(500).json({ error: "Error adding menu item" });
    }
  },
};

function calculateTotalLikes(menuitems) {
  let totalCount = 0;

  menuitems.map((item) => {
    if (item.likesCount) {
      totalCount += item.likesCount;
    }
  });

  return totalCount;
}

function findTodaysSpecial(menuItems) {
  const special = menuItems.find((item) => item.isTodaySpecial == true);
  return special;
}

// Write the buffer directly to disk

async function saveImageToDisk(file, fileName) {
  const buffer = file.buffer;

  const uploadDir = path.join(__dirname, "../uploads");

  await fs.mkdir(uploadDir, { recursive: true });

  const savePath = path.join(uploadDir, fileName);

  await fs.writeFile(savePath, buffer);
}

//Passing the buffer directly to an S3 or Cloud SDK

// async function saveImageToCloud(file) {
//   const fileName = `${Date.now()}-${file.originalname}`;
//   const mimetype = file.mimetype;
//   const size = file.size;
//   const buffer = file.buffer;
//   await s3Client.send(
//     new PutObjectCommand({
//       Bucket: "my-bucket",
//       Key: fileName,
//       Body: buffer,
//       ContentType: mimetype,
//     }),
//   );
// }
