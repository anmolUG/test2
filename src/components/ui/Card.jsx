export const Card = ({
  children,
  className = "",
  hoverable = true,
  onClick = null,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-xl border border-gray-200 shadow-sm
        ${hoverable ? "hover:shadow-lg hover:border-primary-200 transition-all duration-300 cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
