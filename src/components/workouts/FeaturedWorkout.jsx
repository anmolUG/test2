import { WorkoutCard } from "../ui";

export const FeaturedWorkout = ({ workout }) => {
  if (!workout) return null;

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Featured Workout
      </h2>
      <WorkoutCard {...workout} featured={true} />
    </div>
  );
};
