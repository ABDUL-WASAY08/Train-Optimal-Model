const passport = require("passport");
const GitHubStrategy = require("passport-github2").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const { Developer } = require("../model/developerSchema");
const Client = require("../model/clientSchema");
const Admin = require("../model/adminSchema");
const RejectedUser = require("../model/rejectedUserSchema");
const { processGithubProfile } = require("../controller/AuthController");
const { processGoogleProfile } = require("../controller/GoogleAuthController");
passport.serializeUser((user, done) => {
  done(null, user.id);
});
passport.deserializeUser(async (id, done) => {
  try {
    const user =
      (await Developer.findById(id)) ||
      (await Client.findById(id)) ||
      (await Admin.findById(id)) ||
      (await RejectedUser.findById(id));
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GIT_CLIENTID,
      clientSecret: process.env.GIT_CLIENTSEC,
      callbackURL:
        process.env.GITHUB_CALLBACK_URL ||
        "http://localhost:5000/api/auth/github/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        
        const user = await processGithubProfile(accessToken, profile);
        if (user?.__rejected) {
          return done(null, false, { message: "rejected" });
        }
        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
      passReqToCallback: true,
    },
    async (req, accessToken, refreshToken, profile, done) => {
      try {
        const role = req.session?.signupRole;
        const user = await processGoogleProfile(profile, role);
        if (user?.__rejected) {
          return done(null, false, { message: "rejected" });
        }
        if (!user) {
          return done(null, false);
        }
        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);
module.exports = passport;