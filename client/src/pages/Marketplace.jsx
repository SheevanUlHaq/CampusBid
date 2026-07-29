import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import listingService from "../services/listingService.js";
import ListingCard from "../components/ListingCard.jsx";
import Container from "../components/ui/Container.jsx";
import Input from "../components/ui/Input.jsx";
import Select from "../components/ui/Select.jsx";
import { CATEGORIES, SORT_OPTIONS } from "../utils/constants.js";

function Marketplace() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    search: "",
    category: searchParams.get("category") || "",
    listingType: "",
    sort: "newest",
  });

  const fetchListings = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== ""),
      );
      const data = await listingService.getAll(params);
      setListings(data.listings);
    } catch (err) {
      setError("Could not load listings. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timeout = setTimeout(fetchListings, 300);
    return () => clearTimeout(timeout);
  }, [fetchListings]);

  function updateFilter(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <Container className="py-10">
      <h1 className="text-2xl font-semibold text-gray-900">Marketplace</h1>
      <p className="text-gray-500 mt-1">
        Buy and sell with fellow MANIT students.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-6">
        <Input
          placeholder="Search listings..."
          value={filters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          className="sm:col-span-2"
        />
        <Select
          value={filters.category}
          onChange={(e) => updateFilter("category", e.target.value)}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        <Select
          value={filters.listingType}
          onChange={(e) => updateFilter("listingType", e.target.value)}
        >
          <option value="">Fixed price & auctions</option>
          <option value="fixed">Fixed price only</option>
          <option value="auction">Auctions only</option>
        </Select>
      </div>

      <div className="flex justify-end mt-3">
        <Select
          value={filters.sort}
          onChange={(e) => updateFilter("sort", e.target.value)}
          className="max-w-55"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
      </div>

      {loading && (
        <p className="text-gray-400 mt-10 text-center">Loading listings...</p>
      )}
      {error && <p className="text-danger-600 mt-10 text-center">{error}</p>}

      {!loading && !error && listings.length === 0 && (
        <p className="text-gray-400 mt-10 text-center">
          No listings match your filters yet.
        </p>
      )}

      {!loading && !error && listings.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-8">
          {listings.map((listing) => (
            <ListingCard key={listing._id} listing={listing} />
          ))}
        </div>
      )}
    </Container>
  );
}

export default Marketplace;
