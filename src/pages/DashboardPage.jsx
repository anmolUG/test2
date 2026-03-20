import {
  StatsGrid,
  GoalsTracker,
  ActivityChart,
  RecentWorkouts,
  HealthSummary,
} from "../components/dashboard";
import { dashboardData } from "../data/dashboard";

export const DashboardPage = () => {
  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
            Your Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Track your progress and achieve your fitness goals
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Grid */}
        <div className="mb-12">
          <StatsGrid stats={dashboardData.stats} />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <ActivityChart data={dashboardData.activityChart} />
            <RecentWorkouts workouts={dashboardData.recentWorkouts} />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <HealthSummary weekStats={dashboardData.weekStats} />
            <GoalsTracker goals={dashboardData.goals} />
          </div>
        </div>
      </div>
    </main>
  );
};
