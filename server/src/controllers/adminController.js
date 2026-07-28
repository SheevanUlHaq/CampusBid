import asyncHandler from "../utils/asyncHandler.js";
import User from "../models/User.js";
import Listing from "../models/Listing.js";

// @route  GET /api/admin/users
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ success: true, users });
});

// @route  PATCH /api/admin/users/:id/ban
// Toggles ban status rather than a separate ban/unban route — simpler to
// call from a single UI button that just flips state.
const toggleBanUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.role === "admin") {
    res.status(403);
    throw new Error("Cannot ban another admin");
  }

  user.isBanned = !user.isBanned;
  await user.save();

  res.json({ success: true, user: { id: user._id, isBanned: user.isBanned } });
});

// @route  DELETE /api/admin/listings/:id
// Separate from the seller's own deleteListing controller — that one
// checks ownership, this one is an admin override and doesn't need to.
const adminDeleteListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    res.status(404);
    throw new Error("Listing not found");
  }

  await listing.deleteOne();
  res.json({ success: true, message: "Listing deleted by admin" });
});

export { getAllUsers, toggleBanUser, adminDeleteListing };
