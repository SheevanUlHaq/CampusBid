import express from "express";
import cors from "cors";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "CampusBid API is running" });
});

// Feature routers will be mounted here as they're built, e.g:
// app.use("/api/auth", authRoutes);
// app.use("/api/listings", listingRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
