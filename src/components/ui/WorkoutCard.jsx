export const WorkoutCard = ({
  image,
  category,
  title,
  duration,
  difficulty,
  description,
  featured = false,
  onClick = null,
}) => {
  const difficultyColor = {
    beginner: "bg-green-100 text-green-800",
    intermediate: "bg-yellow-100 text-yellow-800",
    advanced: "bg-red-100 text-red-800",
  };

  return (
    <div
      onClick={onClick}
      className={`overflow-hidden rounded-xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-primary-200 cursor-pointer group ${featured ? "md:col-span-2 md:row-span-2" : ""}`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-gray-200 ${featured ? "h-96" : "h-48"}`}
      >
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-200 to-secondary-200" />
        )}

        {featured && (
          <div className="absolute top-4 left-4 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}

        <div className="absolute top-4 right-4">
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full ${difficultyColor[difficulty] || difficultyColor.beginner}`}
          >
            {difficulty}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-block px-2 py-1 rounded text-xs font-semibold bg-primary-100 text-primary-700">
            {category}
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>

        {description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {description}
          </p>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="flex items-center text-gray-700 text-sm">
            <span className="font-semibold">⏱</span>
            <span className="ml-2">{duration} min</span>
          </span>
          <div className="flex gap-2">
            <button className="px-3 py-2 rounded-lg bg-primary-100 text-primary-600 hover:bg-primary-200 text-sm font-semibold transition-colors">
              Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
