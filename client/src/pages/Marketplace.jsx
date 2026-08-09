import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import listingService from "../services/listingService.js";
import ListingCard from "../components/ListingCard.jsx";
import Container from "../components/ui/Container.jsx";
import Input from "../components/ui/Input.jsx";
import Select from "../components/ui/Select.jsx";
import Button from "../components/ui/Button.jsx";
import { CATEGORIES, SORT_OPTIONS } from "../utils/constants.js";

function Marketplace() {
  const [searchParams] = useSearchParams();

  const [listings, setListings] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    category: searchParams.get("category") || "",
    listingType: "",
    sort: "newest",
  });

  const fetchListings = useCallback(
    async (pageToFetch) => {
      setLoading(true);
      setError("");
      try {
        const params = Object.fromEntries(
          Object.entries(filters).filter(([, v]) => v !== ""),
        );
        const data = await listingService.getAll({
          ...params,
          page: pageToFetch,
        });
        setListings(data.listings);
        setPage(data.pagination.page);
        setTotalPages(data.pagination.pages);
      } catch (err) {
        setError("Could not load listings. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [filters],
  );

  // Whenever filters change, always jump back to page 1 — a page number
  // from the old filter set may not even exist under the new one.
  useEffect(() => {
    const timeout = setTimeout(() => fetchListings(1), 300);
    return () => clearTimeout(timeout);
  }, [fetchListings]);

  function updateFilter(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function goToPage(nextPage) {
    if (nextPage < 1 || nextPage > totalPages) return;
    fetchListings(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Builds a compact page list like [1, 2, 3, '...', 9] instead of
  // rendering every page number when there are many pages.
  function getPageNumbers() {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }
    return pages;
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
          className="max-w-[220px]"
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
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-8">
            {listings.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-1 mt-10">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => goToPage(page - 1)}
                disabled={page === 1}
              >
                Previous
              </Button>

              {getPageNumbers().map((p, idx) =>
                p === "..." ? (
                  <span
                    key={`ellipsis-${idx}`}
                    className="px-2 text-sm text-gray-400"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => goToPage(p)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                      p === page
                        ? "bg-primary-700 text-white"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {p}
                  </button>
                ),
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => goToPage(page + 1)}
                disabled={page === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </Container>
  );
}

export default Marketplace;
