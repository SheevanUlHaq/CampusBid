import express from "express";
import {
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
} from "../controllers/listingController.js";
import { placeBid, getBidHistory } from "../controllers/bidController.js";
import { protect } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// /mine must come before /:id or Express treats "mine" as an :id param
router.get("/mine", protect, getMyListings);

router.get("/", getListings);
router.post("/", protect, upload.array("images", 6), createListing);

router.get("/active-bids", protect, getActiveAuctions);
router.get("/won-auctions", protect, getWonAuctions);
router.get("/purchased", protect, getPurchasedItems);

router.post("/:id/bids", protect, placeBid);
router.get("/:id/bids", getBidHistory);

router.get("/:id", getListingById);
router.put("/:id", protect, upload.array("images", 6), updateListing);
router.delete("/:id", protect, deleteListing);
router.patch("/:id/sold", protect, markAsSold);
router.post("/:id/buy", protect, buyListing);

export default router;
