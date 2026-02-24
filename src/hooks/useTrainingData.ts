import { useState, useEffect, useCallback } from "react";
import { WeekProgress, TrainingStats } from "@/types/training";

const ESP32_API_URL = "http://localhost:5000";

interface ApiResponse {
  movesToday: number;
}

// -------- Build 4 weeks calendar (UI owns this) --------
function generateWeeks(): WeekProgress[] {
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - 27); // last 28 days

  const weeks: WeekProgress[] = [];
  let current = new Date(startDate);

  for (let w = 0; w < 4; w++) {
    const week: WeekProgress = {
      weekNumber: w + 1,
      days: [],
    };

    for (let d = 0; d < 7; d++) {
      week.days.push({
        date: current.toISOString().split("T")[0],
        servoMoves: 0,
        targetMoves: 200,
        completed: false,
      });
      current.setDate(current.getDate() + 1);
    }

    weeks.push(week);
  }

  return weeks;
}

export function useTrainingData() {
  const [weeks, setWeeks] = useState<WeekProgress[]>(generateWeeks());
  const [stats, setStats] = useState<TrainingStats>({
    totalDaysCompleted: 0,
    totalDays: 28,
    currentStreak: 0,
    longestStreak: 0,
    totalServoMoves: 0,
    totalTrainingMinutes: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(`${ESP32_API_URL}/progress`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data: ApiResponse = await response.json();
      const todayStr = new Date().toISOString().split("T")[0];

      // Inject today's moves into the correct day
      setWeeks(prev =>
        prev.map(week => ({
          ...week,
          days: week.days.map(day => {
            if (day.date === todayStr) {
              return {
                ...day,
                servoMoves: data.movesToday,
                completed: data.movesToday >= day.targetMoves,
              };
            }
            return day;
          }),
        }))
      );

      setStats(prev => ({
        ...prev,
        totalServoMoves: data.movesToday,
        totalTrainingMinutes: Math.floor(data.movesToday / 2),
      }));

      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError("ESP32 offline");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return { weeks, stats, loading, error, lastUpdated, refetch: fetchData };
}

export { ESP32_API_URL };
