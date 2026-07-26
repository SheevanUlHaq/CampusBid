function Card({ children, className = "", hoverable = false }) {
  return (
    <div
      className={`
        rounded-xl border border-gray-200 bg-white p-5 shadow-sm
        ${hoverable ? "transition-shadow hover:shadow-md" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default Card;
