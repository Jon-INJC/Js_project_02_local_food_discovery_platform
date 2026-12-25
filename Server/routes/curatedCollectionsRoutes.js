//curatedCollectionsRoutes.js
const { Router } = require("express");
const {
  getCuratedCollections,
} = require("../controllers/curatedCollectionsController");

const curatedCollectionsRoutes = Router();

curatedCollectionsRoutes.get("/curatedCollections", getCuratedCollections);

module.exports = curatedCollectionsRoutes;