import { WeekProgress } from "@/types/training";
import { DayBox } from "./DayBox";


interface WeekRowProps {
  week: WeekProgress;
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function WeekRow({ week }: WeekRowProps) {
  const completedCount = week.days.filter((d) => d.completed).length;
  
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-card/30 border border-border/30">
      {/* Week label */}
      <div className="min-w-[50px]">
        <span className="text-xs font-mono text-muted-foreground">W{week.weekNumber}</span>
      </div>
      
      {/* Day boxes */}
      <div className="flex gap-1.5 flex-1">
        {week.days.map((day, index) => (
          <DayBox key={day.date} day={day} dayLabel={DAY_LABELS[index]} />
        ))}
      </div>
      
      {/* Count */}
      <span className="text-xs font-mono text-muted-foreground">{completedCount}/7</span>
    </div>
  );
}
