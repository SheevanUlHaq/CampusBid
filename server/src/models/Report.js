import mongoose from "mongoose";

const REASONS = ["Fake Listing", "Spam", "Wrong Images", "Fraud"];

const reportSchema = new mongoose.Schema(
  {
    listing: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
      required: true,
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    reason: {
      type: String,
      enum: REASONS,
      required: true,
    },
    details: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    status: {
      type: String,
      enum: ["open", "reviewed"],
      default: "open",
    },
  },
  { timestamps: true },
);

// Prevent the same user spamming reports on the same listing repeatedly.
reportSchema.index({ listing: 1, reportedBy: 1 }, { unique: true });

const Report = mongoose.model("Report", reportSchema);

export default Report;
export { REASONS };
