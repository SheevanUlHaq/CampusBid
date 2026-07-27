import mongoose from "mongoose";

const bidSchema = new mongoose.Schema(
  {
    listing: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
      required: true,
      index: true,
    },
    bidder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true },
);

// Fast lookup of bid history for a listing, sorted highest-first.
bidSchema.index({ listing: 1, amount: -1 });

const Bid = mongoose.model("Bid", bidSchema);

export default Bid;
