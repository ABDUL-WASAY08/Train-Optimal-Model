const mongoose = require("mongoose");

const rejectedUserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      index: true,
    },
    role: {
      type: String,
      enum: ["developer", "client"],
    },
    githubId: String,
    googleId: String,
    reason: {
      type: String,
      default: "",
    },
    rejectedAt: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["rejected"],
      default: "rejected",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model(
  "RejectedUser",
  rejectedUserSchema,
  "rejectedUsers",
);
