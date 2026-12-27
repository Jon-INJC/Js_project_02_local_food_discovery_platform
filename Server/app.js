const express = require("express");

const RestaurantRouter = require("./routes/restaurantRoutes");
const menuItemRouter = require("./routes/menuItemRoutes");
const analyticsEventRoutes = require("./routes/analyticsEventRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const restaurantSavesRoutes = require("./routes/restaurantSavesRoutes");
const menuItemLikesRoutes = require("./routes/menuItemLikesRoutes");
const curatedCollectionsRoutes = require("./routes/curatedCollectionsRoutes");
const menuCatgoryRoutes = require("./routes/menuCatgoryRoutes");

const { connectToDb } = require("./db");

const app = express();
app.use(express.json());
const port = 5000;

connectToDb((err) => {
  if (!err) {
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  }
});

app.use(RestaurantRouter);
app.use(menuItemRouter);
app.use(analyticsEventRoutes);
app.use(reviewRoutes);
app.use(restaurantSavesRoutes);
app.use(menuItemLikesRoutes);
app.use(curatedCollectionsRoutes);
app.use(menuCatgoryRoutes);

module.exports = app;
