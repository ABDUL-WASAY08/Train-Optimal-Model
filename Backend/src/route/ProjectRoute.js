const express = require("express");
const {
  createProject,
  getMyProjects,
  getMarketplaceProjects,
  getMarketplaceProjectById,
} = require("../controller/ProjectController");
const ensureAuthenticated = require("../middleware/isAuthenticate");
const router = express.Router();

router.get("/my", ensureAuthenticated, getMyProjects);
router.get("/marketplace", ensureAuthenticated, getMarketplaceProjects);
router.get("/marketplace/:projectId", ensureAuthenticated, getMarketplaceProjectById);
router.post("/", ensureAuthenticated, createProject);

module.exports = router;
