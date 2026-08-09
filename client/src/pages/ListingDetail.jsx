import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import listingService from "../services/listingService.js";
import bidService from "../services/bidService.js";
import chatService from "../services/chatService.js";
import { useAuth } from "../context/AuthContext.jsx";
import Container from "../components/ui/Container.jsx";
import Card from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import CountdownTimer from "../components/CountdownTimer.jsx";
import BidHistory from "../components/BidHistory.jsx";
import ReportModal from "../components/ReportModal.jsx";

function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function ListingDetail() {
  const navigate = useNavigate();

  const { id } = useParams();
  const { user } = useAuth();

  const [listing, setListing] = useState(null);
  const [bids, setBids] = useState([]);
  const [buying, setBuying] = useState(false);
  const [buyError, setBuyError] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [bidAmount, setBidAmount] = useState("");
  const [bidError, setBidError] = useState("");
  const [placingBid, setPlacingBid] = useState(false);

  const [showReportModal, setShowReportModal] = useState(false);

  const loadListing = useCallback(async () => {
    const data = await listingService.getById(id);
    setListing(data.listing);
    if (data.listing.listingType === "auction") {
      const bidData = await bidService.getHistory(id);
      setBids(bidData.bids);
    }
  }, [id]);

  useEffect(() => {
    loadListing()
      .catch(() => setError("Listing not found."))
      .finally(() => setLoading(false));
  }, [loadListing]);

  async function handleBidSubmit(e) {
    e.preventDefault();
    setBidError("");
    setPlacingBid(true);
    try {
      await bidService.placeBid(id, bidAmount);
      setBidAmount("");
      await loadListing(); // refresh price + bid history with the new highest bid
    } catch (err) {
      setBidError(
        err.response?.data?.message || "Could not place bid. Please try again.",
      );
    } finally {
      setPlacingBid(false);
    }
  }

  async function handleBuyNow() {
    setBuyError("");
    setBuying(true);
    try {
      await listingService.buy(id);
      await loadListing(); // refresh so status/buyer updates and the Message button appears
    } catch (err) {
      setBuyError(
        err.response?.data?.message || "Could not complete purchase.",
      );
    } finally {
      setBuying(false);
    }
  }

  async function handleOpenChat() {
    const data = await chatService.getOrCreateForListing(id);
    navigate(`/messages/${data.conversation._id}`);
  }

  if (loading)
    return <p className="text-center text-gray-400 py-20">Loading...</p>;
  if (error)
    return <p className="text-center text-danger-600 py-20">{error}</p>;
  if (!listing) return null;

  const isAuction = listing.listingType === "auction";
  const isOwner = user?.id === listing.seller._id;
  const displayPrice = isAuction
    ? listing.currentHighestBid || listing.startingPrice
    : listing.price;
  const minNextBid = isAuction
    ? (listing.currentHighestBid || listing.startingPrice) +
      (listing.currentHighestBid ? listing.minBidIncrement : 0)
    : null;

  return (
    <Container className="py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <div className="aspect-4/3 rounded-xl overflow-hidden bg-gray-100">
            <img
              src={listing.images[activeImage]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </div>
          {listing.images.length > 1 && (
            <div className="flex gap-2 mt-3">
              {listing.images.map((img, idx) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                    idx === activeImage
                      ? "border-primary-600"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-2xl font-semibold text-gray-900">
              {listing.title}
            </h1>
            {isAuction && <Badge variant="primary">Auction</Badge>}
            {listing.status !== "active" && (
              <Badge variant="gray">{listing.status}</Badge>
            )}
          </div>

          <p className="text-gray-500 mt-2">{listing.description}</p>

          <div className="flex gap-2 mt-4">
            <Badge variant="gray">{listing.category}</Badge>
            <Badge variant="gray">{listing.condition}</Badge>
            <Badge variant="gray">{listing.hostel}</Badge>
          </div>

          <Card className="mt-6">
            <p className="text-sm text-gray-500">
              {isAuction
                ? listing.currentHighestBid
                  ? "Current highest bid"
                  : "Starting price"
                : "Price"}
            </p>
            <p className="text-3xl font-semibold text-gray-900 mt-1">
              {formatCurrency(displayPrice)}
            </p>

            {isAuction && listing.status === "active" && (
              <p className="text-sm text-gray-500 mt-2">
                Time left:{" "}
                <CountdownTimer
                  endTime={listing.auctionEndTime}
                  onExpire={loadListing}
                />
              </p>
            )}
            {isAuction && listing.status !== "active" && (
              <p className="text-sm text-gray-400 mt-2">
                Ended {new Date(listing.auctionEndTime).toLocaleString("en-IN")}
              </p>
            )}

            <div className="mt-4">
              {isOwner ? (
                <p className="text-sm text-gray-400">
                  This is your own listing.
                </p>
              ) : isAuction ? (
                listing.status === "active" ? (
                  <form onSubmit={handleBidSubmit} className="space-y-2">
                    <Input
                      type="number"
                      min={minNextBid}
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                      placeholder={`Min bid: ${formatCurrency(minNextBid)}`}
                      required
                    />
                    {bidError && (
                      <p className="text-sm text-danger-600">{bidError}</p>
                    )}
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={placingBid}
                    >
                      {placingBid ? "Placing bid..." : "Place bid"}
                    </Button>
                  </form>
                ) : (
                  <Button className="w-full" disabled>
                    Auction closed
                  </Button>
                )
              ) : (
                <>
                  <Button
                    className="w-full"
                    onClick={handleBuyNow}
                    disabled={buying || listing.status !== "active"}
                  >
                    {listing.status !== "active"
                      ? "No longer available"
                      : buying
                        ? "Processing..."
                        : "Buy now"}
                  </Button>
                  {buyError && (
                    <p className="text-sm text-danger-600 mt-2">{buyError}</p>
                  )}
                </>
              )}
            </div>
          </Card>

          {isAuction && (
            <Card className="mt-4">
              <h3 className="font-medium text-gray-900 mb-2">Bid history</h3>
              <BidHistory bids={bids} />
            </Card>
          )}

          {listing.buyer && (listing.buyer === user?.id || isOwner) && (
            <Button
              variant="secondary"
              className="w-full mt-3"
              onClick={handleOpenChat}
            >
              {isOwner ? "Message buyer" : "Message seller"}
            </Button>
          )}

          <Card className="mt-4">
            <p className="text-sm text-gray-500">Seller</p>
            <p className="font-medium text-gray-900">{listing.seller.name}</p>
            <p className="text-sm text-gray-500">{listing.seller.hostel}</p>
          </Card>

          {!isOwner && (
            <button
              onClick={() => setShowReportModal(true)}
              className="text-sm text-gray-400 hover:text-danger-600 mt-4"
            >
              Report this listing
            </button>
          )}

          {showReportModal && (
            <ReportModal
              listingId={listing._id}
              onClose={() => setShowReportModal(false)}
            />
          )}
        </div>
      </div>
    </Container>
  );
}

export default ListingDetail;
