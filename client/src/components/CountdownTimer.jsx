import { useState, useEffect } from "react";

function getTimeParts(endTime) {
  const diff = new Date(endTime).getTime() - Date.now();
  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

// Ticks every second on the client. Note: this is purely a *display* timer —
// the actual "is this auction still active" decision is always made
// server-side (see closeExpiredAuctions.js), so a stale client clock can't
// let anyone sneak in a bid after the real deadline.
function CountdownTimer({ endTime, onExpire }) {
  const [parts, setParts] = useState(() => getTimeParts(endTime));

  useEffect(() => {
    const interval = setInterval(() => {
      const next = getTimeParts(endTime);
      setParts(next);
      if (!next) {
        clearInterval(interval);
        onExpire?.();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime, onExpire]);

  if (!parts) {
    return <span className="text-danger-600 font-medium">Auction ended</span>;
  }

  return (
    <span className="font-medium text-gray-900">
      {parts.days > 0 && `${parts.days}d `}
      {String(parts.hours).padStart(2, "0")}:
      {String(parts.minutes).padStart(2, "0")}:
      {String(parts.seconds).padStart(2, "0")}
    </span>
  );
}

export default CountdownTimer;
