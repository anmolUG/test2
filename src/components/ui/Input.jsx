export const Input = ({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  error,
  helpText,
  icon: Icon = null,
  className = "",
  ...props
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
        </label>
      )}

      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon className="w-5 h-5" />
          </div>
        )}

        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            w-full px-4 py-2.5 rounded-lg border-2 transition-all duration-200 text-base
            focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100
            ${Icon ? "pl-12" : ""}
            ${error ? "border-red-500" : "border-gray-200 hover:border-gray-300"}
          `}
          {...props}
        />
      </div>

      {error && (
        <p className="text-red-600 text-sm mt-2 font-medium">{error}</p>
      )}
      {helpText && !error && (
        <p className="text-gray-500 text-sm mt-2">{helpText}</p>
      )}
    </div>
  );
};
