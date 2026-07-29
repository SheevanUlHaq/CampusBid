function Logo({ iconOnly = false, className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        className="w-8 h-8 shrink-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="40" height="40" rx="9" fill="#17325c" />
        <rect x="18.5" y="18" width="3" height="14" rx="1.5" fill="white" />
        <circle cx="20" cy="13" r="7.5" fill="white" />
        <circle cx="22.3" cy="10.5" r="2" fill="#10b981" />
      </svg>
      {!iconOnly && (
        <span className="text-lg font-semibold text-primary-800">
          CampusBid
        </span>
      )}
    </div>
  );
}

export default Logo;
