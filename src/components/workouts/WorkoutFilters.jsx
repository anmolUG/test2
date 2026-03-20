import { Search } from "lucide-react";
import { Input, Select } from "../ui";

export const WorkoutFilters = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  categories,
  difficulties,
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Filters</h3>

      {/* Search */}
      <div className="mb-6">
        <Input
          placeholder="Search workouts..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          icon={Search}
        />
      </div>

      {/* Category */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Category
        </label>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="radio"
                name="category"
                value={cat.id}
                checked={selectedCategory === cat.id}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">{cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div className="mb-6">
        <Select
          label="Difficulty"
          options={difficulties}
          value={selectedDifficulty}
          onChange={(e) => onDifficultyChange(e.target.value)}
          placeholder="All Levels"
        />
      </div>
    </div>
  );
};
