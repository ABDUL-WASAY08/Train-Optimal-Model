const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema(
  {
    googleId: String,
    username: String,
    name: String,
    email: String,
    avatarUrl: String,
    companyName: {
      type: String,
      default: "",
    },
    companySize: {
      type: String,
      default: "",
    },
    industry: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      default: "",
    },
    companyWebsite: {
      type: String,
      default: "",
    },
    contactPhone: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    preferredCommunication: {
      type: String,
      default: "",
    },
    role: {
      type: String,
      enum: ["client"],
      default: "client",
    },
    status: {
      type: String,
      enum: ["pending", "approved"],
      default: "pending",
    },
    dob: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Client", clientSchema, "clients");
