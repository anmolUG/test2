import { ProgressBar, Card } from "../ui";

export const GoalsTracker = ({ goals }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900">Weekly Goals</h3>

      {goals.map((goal) => (
        <Card key={goal.id} className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="font-semibold text-gray-900">{goal.name}</h4>
              <p className="text-sm text-gray-600 mt-1">
                {goal.current} of {goal.target} {goal.unit} • {goal.daysLeft}{" "}
                days left
              </p>
            </div>
            <span className="text-sm font-bold text-primary-600">
              {Math.round(goal.progress)}%
            </span>
          </div>

          <ProgressBar
            value={goal.current}
            max={goal.target}
            variant="primary"
            showLabel={false}
            height="md"
          />
        </Card>
      ))}
    </div>
  );
};
