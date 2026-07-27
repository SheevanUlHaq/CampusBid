import Listing from "../models/Listing.js";

// Lazy sweep: called on every listing read. Finds auctions whose end time
// has passed but are still "active", and closes them — setting the buyer
// to whoever was the highest bidder at close time (null if no bids came in).
//
// This uses a pipeline-style update ([...]  instead of {...}) so we can
// reference one field's value ($currentHighestBidder) when setting another
// (buyer) — a single bulk operation instead of looping per-document.
async function closeExpiredAuctions() {
  await Listing.updateMany(
    {
      listingType: "auction",
      status: "active",
      auctionEndTime: { $lte: new Date() },
    },
    [{ $set: { status: "closed", buyer: "$currentHighestBidder" } }],
  );
}

export default closeExpiredAuctions;
