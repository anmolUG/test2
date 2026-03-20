import { StatCard } from "../ui";
import { Heart, Flame, Zap, Activity } from "lucide-react";

const iconMap = {
  heart: Heart,
  flame: Flame,
  zap: Zap,
  pulse: Activity,
};

export const StatsGrid = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <StatCard
          key={stat.id}
          label={stat.label}
          value={stat.value}
          subtitle={stat.subtitle}
          trend={stat.trend}
          trendDirection={stat.trendDirection}
          icon={iconMap[stat.icon]}
        />
      ))}
    </div>
  );
};
