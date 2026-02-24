import { ProgressHeader } from "@/components/ProgressHeader";
import { StatsCard } from "@/components/StatsCard";
import { WeekRow } from "@/components/WeekRow";
import { ServoControl } from "@/components/ServoControl";
import { useTrainingData, ESP32_API_URL } from "@/hooks/useTrainingData";
import { EMPTY_WEEKS, EMPTY_STATS } from "@/lib/mockData";
import { Calendar, Flame, Trophy, RotateCcw, Clock, Wifi, WifiOff } from "lucide-react";

const Index = () => {
  const { weeks, stats, loading, error, lastUpdated } = useTrainingData();

  const displayWeeks = weeks.length > 0 ? weeks : EMPTY_WEEKS;
  const displayStats = weeks.length > 0 ? stats : EMPTY_STATS;

  // ---------- REHAB BUTTON FUNCTION ----------
  const runRehab = async () => {
    try {
      await fetch("http://localhost:5000/rehab", { method: "POST" });
    } catch (e) {
      console.error("Rehab failed", e);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-6">

        {/* Header */}
        <ProgressHeader stats={displayStats} />

        {/* Connection Status */}
        <div className="mt-4 flex items-center gap-2 text-xs font-mono">
          {error ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive/10 text-destructive">
              <WifiOff className="w-3 h-3" />
              <span>ESP32 offline - {error}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary">
              <Wifi className="w-3 h-3" />
              <span>{loading ? "Connecting..." : "Connected"}</span>
            </div>
          )}
          {lastUpdated && !error && (
            <span className="text-muted-foreground">
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          )}
        </div>

        {/* Stats Grid */}
        <section className="mt-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <StatsCard
              title="Days Done"
              value={displayStats.totalDaysCompleted}
              subtitle={`of ${displayStats.totalDays}`}
              icon={Calendar}
              variant="highlight"
            />
            <StatsCard
              title="Streak"
              value={displayStats.currentStreak}
              subtitle="days"
              icon={Flame}
            />
            <StatsCard
              title="Best"
              value={displayStats.longestStreak}
              subtitle="days"
              icon={Trophy}
            />
            <StatsCard
              title="Time"
              value={`${Math.floor(displayStats.totalTrainingMinutes / 60)}h`}
              subtitle={`${displayStats.totalTrainingMinutes % 60}m`}
              icon={Clock}
            />
          </div>
        </section>

        {/* Servo Control & Activity */}
        <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <ServoControl />

          <div className="p-4 rounded-lg bg-card border border-border">
            <div className="flex items-center gap-2 mb-3">
              <RotateCcw className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                Total Servo Moves
              </span>
            </div>
            <span className="text-3xl font-bold font-mono text-primary">
              {displayStats.totalServoMoves.toLocaleString()}
            </span>
            <p className="text-xs text-muted-foreground mt-1">
              movements recorded
            </p>
          </div>
        </section>

        {/* Week Grid */}
        <section className="mt-6">
          <h2 className="text-sm font-medium text-muted-foreground mb-3">
            Weekly Progress
          </h2>
          <div className="space-y-2">
            {displayWeeks.map((week) => (
              <WeekRow key={week.weekNumber} week={week} />
            ))}
          </div>
        </section>

        {/* ---------- REHAB BUTTON ---------- */}
        <section className="mt-6">
          <button
            onClick={runRehab}
            className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm hover:opacity-90 transition"
          >
            ▶ Start Rehabilitation (Replay Saved Motion)
          </button>
        </section>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className="text-xs text-muted-foreground font-mono">
            API: {ESP32_API_URL}/progress
          </p>
        </footer>

      </div>
    </div>
  );
};

export default Index;
