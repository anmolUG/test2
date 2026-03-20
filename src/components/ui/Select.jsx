export const Select = ({
  label,
  options,
  value,
  onChange,
  placeholder = "Select an option",
  error,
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

      <select
        value={value}
        onChange={onChange}
        className={`
          w-full px-4 py-2.5 rounded-lg border-2 transition-all duration-200 text-base
          focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100
          ${error ? "border-red-500" : "border-gray-200 hover:border-gray-300"}
          bg-white cursor-pointer
        `}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="text-red-600 text-sm mt-2 font-medium">{error}</p>
      )}
    </div>
  );
};
