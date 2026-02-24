import { WeekProgress, TrainingStats, DayProgress } from "@/types/training";

function generateDay(date: Date): DayProgress {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dateOnly = new Date(date);
  dateOnly.setHours(0, 0, 0, 0);
  
  const isPast = dateOnly < today;
  const isToday = dateOnly.getTime() === today.getTime();
  
  return {
    date: date.toISOString().split("T")[0],
    completed: false,
    servoMoves: 0,
    targetMoves: 200,
    duration: 0,
  };
}

export function generateEmptyWeeks(numWeeks: number = 4): WeekProgress[] {
  const weeks: WeekProgress[] = [];
  const today = new Date();
  
  const currentDay = today.getDay();
  const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
  const startOfCurrentWeek = new Date(today);
  startOfCurrentWeek.setDate(today.getDate() + mondayOffset);
  
  for (let weekIndex = 0; weekIndex < numWeeks; weekIndex++) {
    const weekStart = new Date(startOfCurrentWeek);
    weekStart.setDate(startOfCurrentWeek.getDate() - (numWeeks - 1 - weekIndex) * 7);
    
    const days: DayProgress[] = [];
    for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
      const dayDate = new Date(weekStart);
      dayDate.setDate(weekStart.getDate() + dayIndex);
      days.push(generateDay(dayDate));
    }
    
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    
    weeks.push({
      weekNumber: weekIndex + 1,
      startDate: weekStart.toISOString().split("T")[0],
      endDate: weekEnd.toISOString().split("T")[0],
      days,
    });
  }
  
  return weeks;
}

export function calculateStats(weeks: WeekProgress[]): TrainingStats {
  const allDays = weeks.flatMap((w) => w.days);
  const today = new Date().toISOString().split("T")[0];
  const pastDays = allDays.filter((d) => d.date <= today);
  const completedDays = pastDays.filter((d) => d.completed);
  
  let currentStreak = 0;
  const sortedDays = [...pastDays].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  for (const day of sortedDays) {
    if (day.completed) currentStreak++;
    else break;
  }
  
  let longestStreak = 0;
  let tempStreak = 0;
  const chronologicalDays = [...pastDays].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  for (const day of chronologicalDays) {
    if (day.completed) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 0;
    }
  }
  
  return {
    totalDaysCompleted: completedDays.length,
    totalDays: pastDays.length,
    currentStreak,
    longestStreak,
    totalServoMoves: completedDays.reduce((sum, d) => sum + d.servoMoves, 0),
    totalTrainingMinutes: completedDays.reduce((sum, d) => sum + d.duration, 0),
  };
}

export const EMPTY_WEEKS = generateEmptyWeeks(4);
export const EMPTY_STATS = calculateStats(EMPTY_WEEKS);
