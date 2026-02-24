export interface DayProgress {
  date: string;
  completed: boolean;
  servoMoves: number;
  targetMoves: number;
  duration: number; // minutes
}

export interface WeekProgress {
  weekNumber: number;
  startDate: string;
  endDate: string;
  days: DayProgress[];
}

export interface TrainingStats {
  totalDaysCompleted: number;
  totalDays: number;
  currentStreak: number;
  longestStreak: number;
  totalServoMoves: number;
  totalTrainingMinutes: number;
}
