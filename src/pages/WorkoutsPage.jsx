import { useState, useMemo } from "react";
import {
  WorkoutFilters,
  FeaturedWorkout,
  WorkoutGrid,
} from "../components/workouts";
import { workouts, categories, difficulties } from "../data/workouts";

export const WorkoutsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");

  // Filter workouts
  const filteredWorkouts = useMemo(() => {
    return workouts.filter((workout) => {
      const matchesSearch =
        workout.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        workout.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        workout.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" ||
        workout.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesDifficulty =
        !selectedDifficulty || workout.difficulty === selectedDifficulty;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  const featuredWorkout =
    filteredWorkouts.find((w) => w.featured) || filteredWorkouts[0];
  const regularWorkouts = filteredWorkouts.filter((w) => !w.featured);

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Discover Workouts
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Browse our collection of professional workout programs designed for
            all fitness levels
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <WorkoutFilters
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                categories={categories}
                difficulties={difficulties}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Workout */}
            {featuredWorkout && <FeaturedWorkout workout={featuredWorkout} />}

            {/* Results Header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                {regularWorkouts.length} Workouts
              </h2>
            </div>

            {/* Workout Grid */}
            <WorkoutGrid workouts={regularWorkouts} />
          </div>
        </div>
      </div>
    </main>
  );
};
