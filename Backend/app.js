const dotenv = require("dotenv");
dotenv.config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const cors = require("cors");
const passport = require("passport");
const session = require("express-session");
const connectDatabase = require("./src/model/database");
const authRoutes = require("./src/route/AuthRoute");
const accountRoute=require("./src/route/AccountRoute")
require("./src/middleware/passportMiddleware");
const portfolioRoute= require("./src/route/portfolioRoute");
const imageRoute= require("./src/route/ImageRoute");
const projectRoute = require("./src/route/ProjectRoute");
const adminRoute = require("./src/route/AdminRoute");
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true, 
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secretkey",
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(passport.initialize());
app.use(passport.session());
connectDatabase();
app.use("/api/auth", authRoutes);
app.use("/api/account",accountRoute );
app.use("/api/user",portfolioRoute);
app.use("/api/user",imageRoute);
app.use("/api/projects", projectRoute);
app.use("/api/admin", adminRoute);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
