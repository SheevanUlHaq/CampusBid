import asyncHandler from "../utils/asyncHandler.js";
import Report from "../models/Report.js";
import Listing from "../models/Listing.js";

// @route  POST /api/reports   (protected)
const createReport = asyncHandler(async (req, res) => {
  const { listingId, reason, details } = req.body;

  const listing = await Listing.findById(listingId);
  if (!listing) {
    res.status(404);
    throw new Error("Listing not found");
  }

  if (listing.seller.toString() === req.user._id.toString()) {
    res.status(403);
    throw new Error("You cannot report your own listing");
  }

  try {
    const report = await Report.create({
      listing: listingId,
      reportedBy: req.user._id,
      reason,
      details,
    });
    res.status(201).json({ success: true, report });
  } catch (error) {
    // The unique index (listing + reportedBy) throws a duplicate-key error
    // (code 11000) if this user already reported this listing.
    if (error.code === 11000) {
      res.status(400);
      throw new Error("You have already reported this listing");
    }
    throw error;
  }
});

// @route  GET /api/reports   (protected — admin only, enforced at route level)
const getAllReports = asyncHandler(async (req, res) => {
  const reports = await Report.find()
    .sort({ createdAt: -1 })
    .populate("listing", "title status")
    .populate("reportedBy", "name email");

  res.json({ success: true, reports });
});

// @route  PATCH /api/reports/:id/review   (protected — admin only)
const markReviewed = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id);
  if (!report) {
    res.status(404);
    throw new Error("Report not found");
  }

  report.status = "reviewed";
  await report.save();

  res.json({ success: true, report });
});

export { createReport, getAllReports, markReviewed };
