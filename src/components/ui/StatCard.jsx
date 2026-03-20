export const StatCard = ({
  icon: Icon,
  label,
  value,
  subtitle,
  trend,
  trendDirection = "up",
  variant = "default",
  className = "",
}) => {
  const variants = {
    default: "bg-white border-gray-200",
    primary: "bg-primary-50 border-primary-200",
    secondary: "bg-secondary-50 border-secondary-200",
    accent: "bg-accent-50 border-accent-200",
  };

  const trendColor =
    trendDirection === "up" ? "text-green-600" : "text-red-600";
  const trendIcon = trendDirection === "up" ? "↑" : "↓";

  return (
    <div
      className={`p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow duration-300 ${variants[variant]} ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        {Icon && (
          <div className="p-3 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg">
            <Icon className="w-6 h-6 text-primary-600" />
          </div>
        )}
      </div>

      <p className="text-gray-600 text-sm font-medium mb-2">{label}</p>

      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>

        {trend && (
          <div className={`text-sm font-semibold ${trendColor}`}>
            {trendIcon} {trend}
          </div>
        )}
      </div>
    </div>
  );
};
