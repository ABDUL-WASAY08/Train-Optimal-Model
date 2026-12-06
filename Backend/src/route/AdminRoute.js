const express = require("express");
const {
  GetAllUsers,
  GetUserById,
  ApproveUser,
  RejectUser,
} = require("../controller/AdminController");
const ensureAuthenticated = require("../middleware/isAuthenticate");
const router = express.Router();

router.get("/users", ensureAuthenticated, GetAllUsers);
router.get("/users/:id", ensureAuthenticated, GetUserById);
router.patch("/users/:id/approve", ensureAuthenticated, ApproveUser);
router.patch("/users/:id/reject", ensureAuthenticated, RejectUser);

module.exports = router;
