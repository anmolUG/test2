import { Card } from "../ui";

export const HealthSummary = ({ weekStats }) => {
  return (
    <Card className="p-6 bg-gradient-to-br from-primary-50 to-secondary-50">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Week Summary</h3>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <p className="text-sm text-gray-600 mb-2">Total Workouts</p>
          <p className="text-3xl font-bold text-primary-600">
            {weekStats.totalWorkouts}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Calories Burned</p>
          <p className="text-3xl font-bold text-secondary-600">
            {weekStats.totalCalories.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Avg. Duration</p>
          <p className="text-3xl font-bold text-accent-600">
            {weekStats.averageDuration}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Best Day</p>
          <p className="text-3xl font-bold text-emerald-600">
            {weekStats.bestDay}
          </p>
        </div>
      </div>
    </Card>
  );
};
