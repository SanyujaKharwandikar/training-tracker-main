import { TrainingStats } from "@/types/training";
import { Cpu } from "lucide-react";

interface ProgressHeaderProps {
  stats: TrainingStats;
}

export function ProgressHeader({ stats }: ProgressHeaderProps) {
  const completionPercent = stats.totalDays > 0 
    ? Math.round((stats.totalDaysCompleted / stats.totalDays) * 100) 
    : 0;

  return (
    <header>
      <div className="flex items-center gap-3">
        <Cpu className="w-6 h-6 text-primary" />
        <div>
          <h1 className="text-xl font-bold text-foreground">Training Progress</h1>
          <p className="text-xs text-muted-foreground font-mono">
            {completionPercent}% complete
          </p>
        </div>
      </div>
    </header>
  );
}
