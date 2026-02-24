import { DayProgress } from "@/types/training";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DayBoxProps {
  day: DayProgress;
  dayLabel: string;
}

export function DayBox({ day, dayLabel }: DayBoxProps) {
  const today = new Date().toISOString().split("T")[0];
  const isToday = day.date === today;
  const isFuture = day.date > today;
  const progress = day.targetMoves > 0 ? (day.servoMoves / day.targetMoves) * 100 : 0;
  
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            "relative flex flex-col items-center justify-center overflow-hidden",
            "w-8 h-10 sm:w-10 sm:h-12",
            "rounded text-xs font-mono",
            isFuture && "bg-muted/30 text-muted-foreground/50",
            !isFuture && !day.completed && "bg-muted text-muted-foreground",
            day.completed && "bg-primary text-primary-foreground",
            isToday && "ring-2 ring-primary ring-offset-1 ring-offset-background"
          )}
        >
          {/* Progress bar background */}
          {!isFuture && !day.completed && (
            <div
              className="absolute bottom-0 left-0 right-0 bg-primary/40 transition-all duration-300"
              style={{ height: `${Math.min(progress, 100)}%` }}
            />
          )}
          <span className="relative z-10">{day.completed ? "✓" : dayLabel.charAt(0)}</span>
          {!isFuture && !day.completed && progress > 0 && (
            <span className="relative z-10 text-[8px] opacity-70">{Math.round(progress)}%</span>
          )}
        </div>
      </TooltipTrigger>
      <TooltipContent side="top" className="text-xs">
        <p className="font-mono">{day.date}</p>
        <p>{day.servoMoves}/{day.targetMoves} moves</p>
        <p>{Math.round(progress)}% complete</p>
        {day.completed && <p className="text-primary">✓ Done</p>}
      </TooltipContent>
    </Tooltip>
  );
}
