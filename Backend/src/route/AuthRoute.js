const express = require("express");
const passport = require("passport");
const {githubCallback,getProfile,getCommitStats,logout,deleteAccount,} = require("../controller/AuthController");
const { googleCallback } = require("../controller/GoogleAuthController");
const ensureAuthenticated = require("../middleware/isAuthenticate");
const router = express.Router();

const finishAuth = (strategy) => (req, res, next) => {
  passport.authenticate(strategy, (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      const query = info?.message === "rejected" ? "rejected=1" : "error=true";
      return res.redirect(`${process.env.FRONTEND_URI}/Authorization?${query}`);
    }

    return req.logIn(user, (loginErr) => {
      if (loginErr) return next(loginErr);
      if (strategy === "github") return githubCallback(req, res);
      return googleCallback(req, res);
    });
  })(req, res, next);
};


// for githib 
router.get(
  "/github",
  (req, res, next) => {
    req.session.signupRole = req.query.role;
    next();
  },
  passport.authenticate("github", { scope: ["user:email", "read:user", "repo"] })
);
router.get("/github/callback", finishAuth("github"));

// for google 

router.get(
  "/google",
  (req, res, next) => {
    const role = req.query.role;
    if (!["developer", "client", "admin"].includes(role)) {
      return res.redirect(`${process.env.FRONTEND_URI}/Authorization?error=role`);
    }
    req.session.signupRole = role;
    next();
  },
  passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get("/google/callback", finishAuth("google"));
router.get("/me",ensureAuthenticated, getProfile);
router.get("/commit-stats",ensureAuthenticated, getCommitStats);
router.post("/logout",ensureAuthenticated, logout);
router.delete("/delete-account",ensureAuthenticated, deleteAccount);
module.exports = router;