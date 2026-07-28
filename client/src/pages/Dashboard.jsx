import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import listingService from "../services/listingService.js";
import ListingCard from "../components/ListingCard.jsx";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";

const TABS = [
  { key: "mine", label: "My Listings", fetcher: (s) => s.getMine() },
  {
    key: "active",
    label: "Active Auctions",
    fetcher: (s) => s.getActiveBids(),
  },
  { key: "won", label: "Won Auctions", fetcher: (s) => s.getWonAuctions() },
  {
    key: "purchased",
    label: "Purchased Items",
    fetcher: (s) => s.getPurchased(),
  },
];

const EMPTY_MESSAGES = {
  mine: "You haven't listed anything yet.",
  active: "You haven't bid on any active auctions.",
  won: "No auctions won yet.",
  purchased: "No fixed-price purchases yet.",
};

function Dashboard() {
  const [activeTab, setActiveTab] = useState("mine");
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tab = TABS.find((t) => t.key === activeTab);
    setLoading(true);
    tab
      .fetcher(listingService)
      .then((data) => setListings(data.listings))
      .finally(() => setLoading(false));
  }, [activeTab]);

  return (
    <Container className="py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Everything you're selling, bidding on, and buying.
          </p>
        </div>
        <Link to="/sell">
          <Button>New listing</Button>
        </Link>
      </div>

      <div className="flex gap-1 mt-6 border-b border-gray-200">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.key
                ? "border-primary-700 text-primary-700"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading && <p className="text-gray-400 mt-10 text-center">Loading...</p>}

      {!loading && listings.length === 0 && (
        <p className="text-gray-400 mt-10 text-center">
          {EMPTY_MESSAGES[activeTab]}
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

export default Dashboard;
