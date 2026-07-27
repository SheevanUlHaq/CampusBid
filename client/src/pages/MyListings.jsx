import { useState, useEffect } from "react";
import listingService from "../services/listingService.js";
import ListingCard from "../components/ListingCard.jsx";
import Container from "../components/ui/Container.jsx";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";

function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listingService
      .getMine()
      .then((data) => setListings(data.listings))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container className="py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">My listings</h1>
          <p className="text-gray-500 mt-1">
            Everything you've listed for sale or auction.
          </p>
        </div>
        <Link to="/sell">
          <Button>New listing</Button>
        </Link>
      </div>

      {loading && <p className="text-gray-400 mt-10 text-center">Loading...</p>}

      {!loading && listings.length === 0 && (
        <p className="text-gray-400 mt-10 text-center">
          You haven't listed anything yet.{" "}
          <Link
            to="/sell"
            className="text-primary-700 font-medium hover:underline"
          >
            Create your first listing
          </Link>
        </p>
      )}

      {!loading && listings.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-8">
          {listings.map((listing) => (
            <ListingCard key={listing._id} listing={listing} />
          ))}
        </div>
      )}
    </Container>
  );
}

export default MyListings;
