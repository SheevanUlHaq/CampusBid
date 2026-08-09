import asyncHandler from "../utils/asyncHandler.js";
import uploadImages from "../utils/uploadImages.js";
import closeExpiredAuctions from "../utils/closeExpiredAuctions.js";
import Listing from "../models/Listing.js";
import Bid from "../models/Bid.js";

const createListing = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    category,
    condition,
    hostel,
    listingType,
    price,
    startingPrice,
    minBidIncrement,
    auctionEndTime,
  } = req.body;

  if (!req.files || req.files.length === 0) {
    res.status(400);
    throw new Error("At least one image is required");
  }

  if (listingType === "auction" && new Date(auctionEndTime) <= new Date()) {
    res.status(400);
    throw new Error("Auction end time must be in the future");
  }

  const imageUrls = await uploadImages(req.files);

  const listing = await Listing.create({
    title,
    description,
    category,
    condition,
    hostel,
    listingType,
    price: listingType === "fixed" ? price : undefined,
    startingPrice: listingType === "auction" ? startingPrice : undefined,
    minBidIncrement: listingType === "auction" ? minBidIncrement : undefined,
    auctionEndTime: listingType === "auction" ? auctionEndTime : undefined,
    images: imageUrls,
    seller: req.user._id,
  });

  res.status(201).json({ success: true, listing });
});

const getListings = asyncHandler(async (req, res) => {
  await closeExpiredAuctions();

  const {
    category,
    hostel,
    listingType,
    condition,
    search,
    sort = "newest",
    page = 1,
    limit = 12,
  } = req.query;

  const filter = { status: "active" };
  if (category) filter.category = category;
  if (hostel) filter.hostel = hostel;
  if (listingType) filter.listingType = listingType;
  if (condition) filter.condition = condition;
  if (search) filter.$text = { $search: search };

  const sortMap = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    price_low: { price: 1 },
    price_high: { price: -1 },
    ending_soon: { auctionEndTime: 1 },
  };

  const skip = (Number(page) - 1) * Number(limit);

  const [listings, total] = await Promise.all([
    Listing.find(filter)
      .sort(sortMap[sort] || sortMap.newest)
      .skip(skip)
      .limit(Number(limit))
      .populate("seller", "name hostel"),
    Listing.countDocuments(filter),
  ]);

  res.json({
    success: true,
    listings,
    pagination: {
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    },
  });
});

const getListingById = asyncHandler(async (req, res) => {
  await closeExpiredAuctions();

  const listing = await Listing.findById(req.params.id)
    .populate("seller", "name hostel email")
    .populate("currentHighestBidder", "name");

  if (!listing) {
    res.status(404);
    throw new Error("Listing not found");
  }

  res.json({ success: true, listing });
});

const updateListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id);

  if (!listing) {
    res.status(404);
    throw new Error("Listing not found");
  }

  if (listing.seller.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You can only edit your own listings");
  }

  if (listing.listingType === "auction" && listing.currentHighestBid) {
    res.status(400);
    throw new Error("Cannot edit an auction that already has bids");
  }

  const editableFields = [
    "title",
    "description",
    "category",
    "condition",
    "hostel",
    "price",
  ];
  editableFields.forEach((field) => {
    if (req.body[field] !== undefined) listing[field] = req.body[field];
  });

  if (req.files && req.files.length > 0) {
    const newImageUrls = await uploadImages(req.files);
    listing.images = [...listing.images, ...newImageUrls].slice(0, 6);
  }

  await listing.save();
  res.json({ success: true, listing });
});

const deleteListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id);

  if (!listing) {
    res.status(404);
    throw new Error("Listing not found");
  }

  if (listing.seller.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You can only delete your own listings");
  }

  await listing.deleteOne();
  res.json({ success: true, message: "Listing deleted" });
});

const markAsSold = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id);

  if (!listing) {
    res.status(404);
    throw new Error("Listing not found");
  }

  if (listing.seller.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You can only update your own listings");
  }

  if (listing.listingType !== "fixed") {
    res.status(400);
    throw new Error("Only fixed-price listings can be manually marked as sold");
  }

  listing.status = "sold";
  listing.buyer = req.body.buyerId || null;
  await listing.save();

  res.json({ success: true, listing });
});

// @route  POST /api/listings/:id/buy   (protected — buyer-initiated purchase)
const buyListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id);

  if (!listing) {
    res.status(404);
    throw new Error("Listing not found");
  }

  if (listing.listingType !== "fixed") {
    res.status(400);
    throw new Error("This listing is not available for direct purchase");
  }

  if (listing.seller.toString() === req.user._id.toString()) {
    res.status(403);
    throw new Error("You cannot buy your own listing");
  }

  // Atomic guard: only succeeds if the listing is still "active" at the
  // moment this runs — if two buyers click "Buy now" within milliseconds
  // of each other, only the first one's update actually matches and wins.
  // The second gets updated === null and a clear "already sold" error,
  // instead of silently overwriting the first buyer.
  const updated = await Listing.findOneAndUpdate(
    { _id: req.params.id, status: "active" },
    { $set: { status: "sold", buyer: req.user._id } },
    { new: true },
  );

  if (!updated) {
    res.status(409);
    throw new Error("This item was just bought by someone else.");
  }

  res.json({ success: true, listing: updated });
});

const getMyListings = asyncHandler(async (req, res) => {
  const listings = await Listing.find({ seller: req.user._id }).sort({
    createdAt: -1,
  });
  res.json({ success: true, listings });
});

// @route  GET /api/listings/active-bids   (protected)
const getActiveAuctions = asyncHandler(async (req, res) => {
  await closeExpiredAuctions();

  // Listings this user has placed at least one bid on, that are still open —
  // not just ones they're currently winning.
  const listingIds = await Bid.distinct("listing", { bidder: req.user._id });

  const listings = await Listing.find({
    _id: { $in: listingIds },
    listingType: "auction",
    status: "active",
  }).sort({ auctionEndTime: 1 });

  res.json({ success: true, listings });
});

// @route  GET /api/listings/won-auctions   (protected)
const getWonAuctions = asyncHandler(async (req, res) => {
  await closeExpiredAuctions();

  const listings = await Listing.find({
    listingType: "auction",
    status: "closed",
    buyer: req.user._id,
  }).sort({ updatedAt: -1 });

  res.json({ success: true, listings });
});

// @route  GET /api/listings/purchased   (protected)
const getPurchasedItems = asyncHandler(async (req, res) => {
  const listings = await Listing.find({
    status: "sold",
    buyer: req.user._id,
  }).sort({ updatedAt: -1 });

  res.json({ success: true, listings });
});

export {
  createListing,
  getListings,
  getListingById,
  updateListing,
  deleteListing,
  markAsSold,
  buyListing,
  getMyListings,
  getActiveAuctions,
  getWonAuctions,
  getPurchasedItems,
};
