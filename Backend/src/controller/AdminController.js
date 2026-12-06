const { Developer } = require("../model/developerSchema");
const Client = require("../model/clientSchema");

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
  "name username email avatarUrl role companyName industry skills createdAt";

const GetAllUsers = async (req, res) => {
  if (!ensureAdmin(req, res)) return;

  try {
    const [developers, clients] = await Promise.all([
      Developer.find({}, LIST_PROJECTION).sort({ createdAt: -1 }).lean(),
      Client.find({}, LIST_PROJECTION).sort({ createdAt: -1 }).lean(),
    ]);

    const combined = [
      ...developers.map((user) => ({
        ...user,
        role: user.role || "developer",
      })),
      ...clients.map((user) => ({
        ...user,
        role: user.role || "client",
      })),
    ];

    // Dedupe by email (a user can exist in both collections) and keep the
    // richest record so no profile data is lost.
    const score = (user) =>
      (Array.isArray(user.skills) ? user.skills.length : 0) +
      Object.values(user).filter(
        (value) => value !== null && value !== "" && value !== undefined
      ).length;

    const byKey = new Map();
    for (const user of combined) {
      const key = String(user.email || user._id)
        .toLowerCase()
        .trim();
      const existing = byKey.get(key);
      if (!existing || score(user) > score(existing)) {
        byKey.set(key, user);
      }
    }

    const users = [...byKey.values()].sort(
      (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );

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
    } else {
      user = await Client.findById(id, SECRET_PROJECTION).lean();
      if (user) user.role = user.role || "client";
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

module.exports = { GetAllUsers, GetUserById };
