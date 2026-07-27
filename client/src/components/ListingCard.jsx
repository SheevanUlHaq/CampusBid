import { Link } from "react-router-dom";
import Card from "./ui/Card.jsx";
import Badge from "./ui/Badge.jsx";

function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function ListingCard({ listing }) {
  const isAuction = listing.listingType === "auction";
  const displayPrice = isAuction
    ? listing.currentHighestBid || listing.startingPrice
    : listing.price;

  return (
    <Link to={`/listings/${listing._id}`}>
      <Card hoverable className="p-0 overflow-hidden h-full flex flex-col">
        <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4 flex flex-col gap-2 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-medium text-gray-900 line-clamp-1">
              {listing.title}
            </h3>
            {isAuction && <Badge variant="primary">Auction</Badge>}
          </div>

          <p className="text-sm text-gray-500 line-clamp-2 flex-1">
            {listing.description}
          </p>

          <div className="flex items-center justify-between pt-1">
            <span className="font-semibold text-gray-900">
              {isAuction && !listing.currentHighestBid ? "Starts at " : ""}
              {formatCurrency(displayPrice)}
            </span>
            <span className="text-xs text-gray-400">{listing.hostel}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

export default ListingCard;
