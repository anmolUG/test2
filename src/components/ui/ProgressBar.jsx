export const ProgressBar = ({
  value = 0,
  max = 100,
  variant = "primary",
  showLabel = true,
  animated = true,
  height = "md",
  className = "",
}) => {
  const percentage = Math.min((value / max) * 100, 100);

  const variants = {
    primary: "bg-primary-600",
    secondary: "bg-secondary-600",
    accent: "bg-accent-500",
    success: "bg-green-500",
    warning: "bg-yellow-500",
  };

  const heightClasses = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  return (
    <div className={`w-full ${className}`}>
      <div
        className={`bg-gray-200 rounded-full overflow-hidden ${heightClasses[height] || heightClasses.md}`}
      >
        <div
          className={`${variants[variant]} ${animated ? "transition-all duration-500 ease-out" : ""} rounded-full ${heightClasses[height] || heightClasses.md}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <p className="text-sm font-medium text-gray-600 mt-2">
          {Math.round(percentage)}% completed
        </p>
      )}
    </div>
  );
};
