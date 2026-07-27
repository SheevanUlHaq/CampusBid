function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function BidHistory({ bids }) {
  if (bids.length === 0) {
    return <p className="text-sm text-gray-400">No bids yet. Be the first.</p>;
  }

  return (
    <ul className="divide-y divide-gray-100">
      {bids.map((bid, idx) => (
        <li
          key={bid._id}
          className="flex items-center justify-between py-2 text-sm"
        >
          <span
            className={
              idx === 0 ? "font-medium text-gray-900" : "text-gray-500"
            }
          >
            {bid.bidder.name}
            {idx === 0 && " — highest"}
          </span>
          <span
            className={
              idx === 0 ? "font-semibold text-gray-900" : "text-gray-500"
            }
          >
            {formatCurrency(bid.amount)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default BidHistory;
