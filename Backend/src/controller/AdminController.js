const { Developer, Certificate } = require("../model/developerSchema");
const Client = require("../model/clientSchema");
const Project = require("../model/projectSchema");
const RejectedUser = require("../model/rejectedUserSchema");
const cloudinary = require("../api/cloudinary");

const ensureAdmin = (req, res) => {
  if (!req.user || req.user.role !== "admin") {
    res.status(403).json({
      success: false,
      message: "Admin access only",
    });
    return false;
  }
  return true;
};

const SECRET_PROJECTION = "-accessToken -githubId -googleId -cvPublicId -__v";

const LIST_PROJECTION =
  "name username email avatarUrl role status companyName industry skills createdAt";

const GetAllUsers = async (req, res) => {
  if (!ensureAdmin(req, res)) return;

  try {
    const [developers, clients] = await Promise.all([
      Developer.find({}, LIST_PROJECTION).sort({ createdAt: -1 }).lean(),
      Client.find({}, LIST_PROJECTION).sort({ createdAt: -1 }).lean(),
    ]);

    const users = [
      ...developers.map((user) => ({
        ...user,
        role: user.role || "developer",
        status: user.status || "approved",
      })),
      ...clients.map((user) => ({
        ...user,
        role: user.role || "client",
        status: user.status || "approved",
      })),
    ].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
      error: error.message,
    });
  }
};

const GetUserById = async (req, res) => {
  if (!ensureAdmin(req, res)) return;

  const { id } = req.params;

  try {
    let user = await Developer.findById(id, SECRET_PROJECTION).lean();
    if (user) {
      user.role = user.role || "developer";
      user.status = user.status || "approved";
    } else {
      user = await Client.findById(id, SECRET_PROJECTION).lean();
      if (user) {
        user.role = user.role || "client";
        user.status = user.status || "approved";
      }
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid user id",
      });
    }
    console.error("Error fetching user:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch user",
      error: error.message,
    });
  }
};

const ApproveUser = async (req, res) => {
  if (!ensureAdmin(req, res)) return;

  const { id } = req.params;

  try {
    let Model = Developer;
    let user = await Developer.findById(id);

    if (!user) {
      Model = Client;
      user = await Client.findById(id);
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.status = "approved";
    await user.save();

    const updatedUser = await Model.findById(id, SECRET_PROJECTION).lean();

    res.status(200).json({
      success: true,
      message: "User approved successfully",
      data: updatedUser,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid user id",
      });
    }
    console.error("Error approving user:", error);
    res.status(500).json({
      success: false,
      message: "Failed to approve user",
      error: error.message,
    });
  }
};

const destroyCloudinaryAsset = async (publicId, options) => {
  try {
    await cloudinary.uploader.destroy(publicId, options);
  } catch (error) {
    console.error(`Failed to destroy cloudinary asset ${publicId}:`, error.message);
  }
};

const RejectUser = async (req, res) => {
  if (!ensureAdmin(req, res)) return;

  const { id } = req.params;
  const reason = String(req.body?.reason || "").trim();

  try {
    let role = "developer";
    let Model = Developer;
    let user = await Developer.findById(id);

    if (!user) {
      role = "client";
      Model = Client;
      user = await Client.findById(id);
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const email = user.email ? String(user.email).trim().toLowerCase() : "";
    const name = user.name || user.username || "";

    const rejectedData = {
      name,
      role: user.role || role,
      reason,
      rejectedAt: new Date(),
      status: "rejected",
    };

    if (email) rejectedData.email = email;
    if (user.githubId) rejectedData.githubId = String(user.githubId);
    if (user.googleId) rejectedData.googleId = String(user.googleId);

    await RejectedUser.findByIdAndUpdate(user._id, rejectedData, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });

    const certificates = await Certificate.find({ userId: id })
      .select("publicId")
      .lean();

    await Promise.all([
      ...certificates.map((certificate) =>
        destroyCloudinaryAsset(certificate.publicId),
      ),
      ...(user.cvPublicId
        ? [destroyCloudinaryAsset(user.cvPublicId, { resource_type: "raw" })]
        : []),
    ]);

    await Certificate.deleteMany({ userId: id });
    await Project.deleteMany({ clientId: id });
    await Model.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "User rejected and all related data deleted",
      data: {
        _id: id,
        name,
        email,
        role: user.role || role,
      },
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid user id",
      });
    }
    console.error("Error rejecting user:", error);
    res.status(500).json({
      success: false,
      message: "Failed to reject user",
      error: error.message,
    });
  }
};

module.exports = { GetAllUsers, GetUserById, ApproveUser, RejectUser };
