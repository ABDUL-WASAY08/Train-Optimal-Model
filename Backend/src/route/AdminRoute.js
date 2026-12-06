const express = require("express");
const { GetAllUsers, GetUserById } = require("../controller/AdminController");
const ensureAuthenticated = require("../middleware/isAuthenticate");
const router = express.Router();

router.get("/users", ensureAuthenticated, GetAllUsers);
router.get("/users/:id", ensureAuthenticated, GetUserById);

module.exports = router;
