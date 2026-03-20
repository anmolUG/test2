export const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) => {
  const baseStyles =
    "font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-primary-600 text-white hover:bg-primary-700 shadow-md hover:shadow-lg active:scale-95",
    secondary:
      "bg-secondary-600 text-white hover:bg-secondary-700 shadow-md hover:shadow-lg active:scale-95",
    outline:
      "border-2 border-primary-600 text-primary-600 hover:bg-primary-50 active:scale-95",
    ghost: "text-primary-600 hover:bg-primary-50 active:scale-95",
    accent:
      "bg-accent-500 text-white hover:bg-accent-600 shadow-md hover:shadow-lg active:scale-95",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2.5 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
