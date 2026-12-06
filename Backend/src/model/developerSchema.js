const mongoose = require("mongoose");
const developerSchema = new mongoose.Schema(
  {
    githubId: String,
    googleId: String,
    username: String,
    name: String,
    bio: String,
    email: String,
    avatarUrl: String,
    role: {
      type: String,
      enum: ["developer", "client", "admin"],
      default: "developer",
    },
    status: {
      type: String,
      enum: ["pending", "approved"],
      default: "pending",
    },
    accessToken: String,
    topLanguages: Array,
    repositories: [
      {
        id: Number,
        name: String,
        description: String,
        html_url: String,
        stargazers_count: Number,
        forks_count: Number,
        watchers_count: Number,
        open_issues_count: Number,
        language: String,
        private: Boolean,
        updated_at: Date,
        has_readme: Boolean,
        subtitle: String,
        liveUrl: String,
        imageUrl: String,
        imagePublicId: String,
        topics: Array,
      },
    ],
    Filteredrepositories: [
      {
        id: Number,
        name: String,
        description: String,
        html_url: String,
        stargazers_count: Number,
        forks_count: Number,
        watchers_count: Number,
        open_issues_count: Number,
        language: String,
        private: Boolean,
        updated_at: Date,
        has_readme: Boolean,
        subtitle: String,
        liveUrl: String,
        imageUrl: String,
        imagePublicId: String,
        topics: Array,
      },
    ],
    skills: {
      type: [String],
      default: [],
    },
    education: {
      type: Array,
      default: [],
    },
    workExperience: {
      type: Array,
      default: [],
    },
    dob: {
      type: Date,
      default: null,
    },
    githubUrl: String,
    linkedinUrl: String,
    twitterUrl: String,
    websiteUrl: String,
    portfolioUrl: String,
    cvUrl: String,
    cvPublicId: String,
    cvName: String,
    SetRepo: {
      type: Boolean,
      default: false,
    },
    countPortfolio: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);
const certificateSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Developer",
      required: true,
    },
    certificateUrl: {
      type: String,
      required: true,
    },
    certificateName: {
      type: String,
      required: true,
    },
    companyName: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    issueDate: {
      type: String,
      default: "",
    },
    publicId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Developer = mongoose.model("Developer", developerSchema, "developers");
const Certificate = mongoose.model("Certificate", certificateSchema, "certificates");

module.exports = { Developer, Certificate };
