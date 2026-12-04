const mongoose = require("mongoose");
const Project = require("../model/projectSchema");

const CLIENT_PUBLIC_FIELDS =
  "name username companyName companySize industry preferredCommunication location email contactPhone avatarUrl";

const normalizeSkills = (skills) => {
  const list = Array.isArray(skills)
    ? skills
    : String(skills || "").split(",");

  return [...new Set(list.map((skill) => String(skill).trim()).filter(Boolean))];
};

const createProject = async (req, res) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized, please login first" });
    }
    if (req.user.role !== "client") {
      return res
        .status(403)
        .json({ success: false, message: "Only clients can create projects" });
    }

    const {
      title,
      description,
      requiredSkills,
      budget,
      expectedDeliveryDays,
      projectRequirement,
      deliverables,
    } = req.body;

    const budgetValue = Number(budget);
    const deliveryDays = Number(expectedDeliveryDays);

    if (!title || !String(title).trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Project title is required" });
    }
    if (!description || !String(description).trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Project description is required" });
    }
    if (!Number.isFinite(budgetValue) || budgetValue < 0) {
      return res
        .status(400)
        .json({ success: false, message: "A valid budget is required" });
    }
    if (!Number.isFinite(deliveryDays) || deliveryDays < 1) {
      return res
        .status(400)
        .json({ success: false, message: "Expected delivery days must be at least 1" });
    }

    const project = await Project.create({
      clientId: req.user._id,
      title: String(title).trim(),
      description: String(description).trim(),
      requiredSkills: normalizeSkills(requiredSkills),
      budget: budgetValue,
      expectedDeliveryDays: Math.round(deliveryDays),
      projectRequirement: String(projectRequirement || "").trim(),
      deliverables: String(deliverables || "").trim(),
      status: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Project published successfully",
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to publish project",
      error: error.message,
    });
  }
};

const getMyProjects = async (req, res) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized, please login first" });
    }
    if (req.user.role !== "client") {
      return res
        .status(403)
        .json({ success: false, message: "Only clients can view their projects" });
    }

    const projects = await Project.find({ clientId: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      message: "Projects fetched successfully",
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
      error: error.message,
    });
  }
};

const getMarketplaceProjects = async (req, res) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized, please login first" });
    }
    if (req.user.role !== "developer") {
      return res
        .status(403)
        .json({ success: false, message: "Only developers can access the marketplace" });
    }

    const projects = await Project.find({ status: "pending" })
      .populate("clientId", CLIENT_PUBLIC_FIELDS)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Marketplace projects fetched successfully",
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch marketplace projects",
      error: error.message,
    });
  }
};

const getMarketplaceProjectById = async (req, res) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized, please login first" });
    }
    if (req.user.role !== "developer") {
      return res
        .status(403)
        .json({ success: false, message: "Only developers can access the marketplace" });
    }

    const { projectId } = req.params;
    if (!mongoose.isValidObjectId(projectId)) {
      return res.status(400).json({ success: false, message: "Invalid project id" });
    }

    const project = await Project.findOne({
      _id: projectId,
      status: "pending",
    }).populate("clientId", CLIENT_PUBLIC_FIELDS);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found or no longer open for bids",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project fetched successfully",
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch project",
      error: error.message,
    });
  }
};

module.exports = {
  createProject,
  getMyProjects,
  getMarketplaceProjects,
  getMarketplaceProjectById,
};
