import express from "express";
import {
  getAllUsers,
  toggleBanUser,
  adminDeleteListing,
} from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Every route here requires both a valid token AND the admin role.
router.use(protect, adminOnly);

router.get("/users", getAllUsers);
router.patch("/users/:id/ban", toggleBanUser);
router.delete("/listings/:id", adminDeleteListing);

export default router;
