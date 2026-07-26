const VARIANTS = {
  primary: "bg-primary-50 text-primary-700",
  success: "bg-success-50 text-success-700",
  danger: "bg-danger-50 text-danger-600",
  gray: "bg-gray-100 text-gray-600",
};

function Badge({ children, variant = "primary", className = "" }) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
        ${VARIANTS[variant]} ${className}
      `}
    >
      {children}
    </span>
  );
}

export default Badge;
