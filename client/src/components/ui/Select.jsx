function Select({ label, error, id, className = "", children, ...rest }) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`
          w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-900 bg-white
          outline-none transition-colors
          focus:border-primary-600 focus:ring-2 focus:ring-primary-100
          ${error ? "border-danger-500" : "border-gray-300"}
          ${className}
        `}
        {...rest}
      >
        {children}
      </select>
      {error && <p className="mt-1.5 text-sm text-danger-600">{error}</p>}
    </div>
  );
}

export default Select;
