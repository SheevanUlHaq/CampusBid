import asyncHandler from "../utils/asyncHandler.js";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import Listing from "../models/Listing.js";

// @route  GET /api/conversations/listing/:listingId   (protected)
const getOrCreateConversation = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.listingId);

  if (!listing) {
    res.status(404);
    throw new Error("Listing not found");
  }

  const isSeller = listing.seller.toString() === req.user._id.toString();
  const isBuyer = listing.buyer?.toString() === req.user._id.toString();

  if (!isSeller && !isBuyer) {
    res.status(403);
    throw new Error("You are not part of this transaction");
  }

  if (!["sold", "closed"].includes(listing.status) || !listing.buyer) {
    res.status(400);
    throw new Error("Chat unlocks once this listing has a confirmed buyer");
  }

  let conversation = await Conversation.findOne({ listing: listing._id });

  if (!conversation) {
    conversation = await Conversation.create({
      listing: listing._id,
      buyer: listing.buyer,
      seller: listing.seller,
    });
  }

  res.json({ success: true, conversation });
});

// @route  GET /api/conversations   (protected — inbox list)
const getMyConversations = asyncHandler(async (req, res) => {
  const conversations = await Conversation.find({
    $or: [{ buyer: req.user._id }, { seller: req.user._id }],
  })
    .sort({ lastMessageAt: -1 })
    .populate("listing", "title images")
    .populate("buyer", "name")
    .populate("seller", "name");

  res.json({ success: true, conversations });
});

// @route  GET /api/conversations/:id/messages   (protected)
const getMessages = asyncHandler(async (req, res) => {
  const conversation = await Conversation.findById(req.params.id);

  if (!conversation) {
    res.status(404);
    throw new Error("Conversation not found");
  }

  const isParticipant =
    conversation.buyer.toString() === req.user._id.toString() ||
    conversation.seller.toString() === req.user._id.toString();

  if (!isParticipant) {
    res.status(403);
    throw new Error("You are not part of this conversation");
  }

  const messages = await Message.find({ conversation: conversation._id })
    .sort({ createdAt: 1 })
    .populate("sender", "name");

  res.json({ success: true, messages });
});

// @route  POST /api/conversations/:id/messages   (protected)
const sendMessage = asyncHandler(async (req, res) => {
  const { text } = req.body;

  if (!text?.trim()) {
    res.status(400);
    throw new Error("Message cannot be empty");
  }

  const conversation = await Conversation.findById(req.params.id);

  if (!conversation) {
    res.status(404);
    throw new Error("Conversation not found");
  }

  const isParticipant =
    conversation.buyer.toString() === req.user._id.toString() ||
    conversation.seller.toString() === req.user._id.toString();

  if (!isParticipant) {
    res.status(403);
    throw new Error("You are not part of this conversation");
  }

  const message = await Message.create({
    conversation: conversation._id,
    sender: req.user._id,
    text: text.trim(),
  });

  conversation.lastMessageAt = new Date();
  await conversation.save();

  await message.populate("sender", "name");

  res.status(201).json({ success: true, message });
});

export {
  getOrCreateConversation,
  getMyConversations,
  getMessages,
  sendMessage,
};
