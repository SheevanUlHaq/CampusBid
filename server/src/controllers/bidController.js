import asyncHandler from "../utils/asyncHandler.js";
import closeExpiredAuctions from "../utils/closeExpiredAuctions.js";
import Listing from "../models/Listing.js";
import Bid from "../models/Bid.js";

// @route  POST /api/listings/:id/bids   (protected)
const placeBid = asyncHandler(async (req, res) => {
  const { amount } = req.body;
  const listingId = req.params.id;
  const bidAmount = Number(amount);

  if (!bidAmount || bidAmount <= 0) {
    res.status(400);
    throw new Error("A valid bid amount is required");
  }

  // Close this auction first if its time has already passed, so we don't
  // accept a bid on something that should already be over.
  await closeExpiredAuctions();

  const listing = await Listing.findById(listingId);

  if (!listing) {
    res.status(404);
    throw new Error("Listing not found");
  }
  if (listing.listingType !== "auction") {
    res.status(400);
    throw new Error("This listing is not an auction");
  }
  if (listing.seller.toString() === req.user._id.toString()) {
    res.status(403);
    throw new Error("You cannot bid on your own listing");
  }
  if (listing.status !== "active") {
    res.status(400);
    throw new Error("This auction has already closed");
  }

  const minRequiredBid = listing.currentHighestBid
    ? listing.currentHighestBid + listing.minBidIncrement
    : listing.startingPrice;

  if (bidAmount < minRequiredBid) {
    res.status(400);
    throw new Error(`Your bid must be at least ₹${minRequiredBid}`);
  }

  // Atomic compare-and-set: the "is this bid still high enough" check and
  // the write happen as one indivisible database operation. If two people
  // bid at the same instant, only the first to reach MongoDB succeeds —
  // the second's filter no longer matches (currentHighestBid already moved)
  // and findOneAndUpdate returns null, which we treat as "you were outbid".
  const updated = await Listing.findOneAndUpdate(
    {
      _id: listingId,
      status: "active",
      auctionEndTime: { $gt: new Date() },
      currentHighestBid: listing.currentHighestBid,
      // $expr: {
      //   $gte: [
      //     bidAmount,
      //     {
      //       $cond: [
      //         { $eq: ["$currentHighestBid", null] },
      //         "$startingPrice",
      //         { $add: ["$currentHighestBid", "$minBidIncrement"] },
      //       ],
      //     },
      //   ],
      // },
    },
    {
      $set: {
        currentHighestBid: bidAmount,
        currentHighestBidder: req.user._id,
      },
    },
    { new: true },
  );

  if (!updated) {
    res.status(409);
    throw new Error(
      "Someone just placed a higher bid. Please refresh and try again.",
    );
  }

  await Bid.create({
    listing: listingId,
    bidder: req.user._id,
    amount: bidAmount,
  });

  res.status(201).json({ success: true, listing: updated });
});

// @route  GET /api/listings/:id/bids   (public)
const getBidHistory = asyncHandler(async (req, res) => {
  const bids = await Bid.find({ listing: req.params.id })
    .sort({ amount: -1 })
    .limit(50)
    .populate("bidder", "name");

  res.json({ success: true, bids });
});

export { placeBid, getBidHistory };
