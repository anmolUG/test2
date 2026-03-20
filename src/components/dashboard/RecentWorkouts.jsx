import { Card, Badge } from "../ui";
import { Clock, Flame } from "lucide-react";

export const RecentWorkouts = ({ workouts }) => {
  const difficultyColor = {
    beginner: "success",
    intermediate: "warning",
    advanced: "danger",
  };

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Workouts</h3>

      <div className="space-y-4">
        {workouts.map((workout) => (
          <Card
            key={workout.id}
            className="p-5 flex items-center justify-between hover:bg-gray-50"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h4 className="font-semibold text-gray-900">{workout.title}</h4>
                <Badge variant={difficultyColor[workout.difficulty]} size="sm">
                  {workout.difficulty}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">{workout.date}</p>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="flex items-center gap-1 text-gray-700 text-sm mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="font-medium">{workout.duration} min</span>
                </div>
                <div className="flex items-center gap-1 text-orange-600 text-sm">
                  <Flame className="w-4 h-4" />
                  <span className="font-medium">
                    {workout.caloriesBurned} cal
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
