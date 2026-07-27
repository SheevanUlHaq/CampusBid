function Textarea({ label, error, id, className = "", rows = 4, ...rest }) {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        className={`
          w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-900
          placeholder:text-gray-400 outline-none transition-colors resize-none
          focus:border-primary-600 focus:ring-2 focus:ring-primary-100
          ${error ? "border-danger-500" : "border-gray-300"}
          ${className}
        `}
        {...rest}
      />
      {error && <p className="mt-1.5 text-sm text-danger-600">{error}</p>}
    </div>
  );
}

export default Textarea;
