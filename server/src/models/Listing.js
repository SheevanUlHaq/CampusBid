import mongoose from "mongoose";

const CATEGORIES = [
  "Books",
  "Cycles",
  "Laptops",
  "Monitors",
  "Furniture",
  "Hostel Essentials",
  "Calculators",
  "Kitchen Appliances",
  "Electronics",
];

const CONDITIONS = ["New", "Like New", "Good", "Fair", "Poor"];

const listingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: 2000,
    },
    category: {
      type: String,
      enum: CATEGORIES,
      required: [true, "Category is required"],
    },
    condition: {
      type: String,
      enum: CONDITIONS,
      required: [true, "Condition is required"],
    },
    images: {
      type: [String],
      validate: {
        validator: (arr) => arr.length > 0 && arr.length <= 6,
        message: "A listing must have between 1 and 6 images",
      },
      required: true,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    hostel: {
      type: String,
      trim: true,
      required: [true, "Hostel is required so buyers know pickup location"],
    },

    listingType: {
      type: String,
      enum: ["fixed", "auction"],
      required: true,
    },

    price: {
      type: Number,
      min: 0,
      required: function () {
        return this.listingType === "fixed";
      },
    },

    startingPrice: {
      type: Number,
      min: 0,
      required: function () {
        return this.listingType === "auction";
      },
    },
    minBidIncrement: {
      type: Number,
      min: 1,
      default: 10,
      required: function () {
        return this.listingType === "auction";
      },
    },
    auctionEndTime: {
      type: Date,
      required: function () {
        return this.listingType === "auction";
      },
    },
    currentHighestBid: {
      type: Number,
      default: null,
    },
    currentHighestBidder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    status: {
      type: String,
      enum: ["active", "closed", "sold"],
      default: "active",
    },

    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true },
);

listingSchema.index({ category: 1, hostel: 1, listingType: 1, status: 1 });
listingSchema.index({ title: "text", description: "text" });

const Listing = mongoose.model("Listing", listingSchema);

export default Listing;
export { CATEGORIES, CONDITIONS };
