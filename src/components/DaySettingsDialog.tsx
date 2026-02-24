import { useState } from "react";
import { DayProgress } from "@/types/training";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Clock, Gauge } from "lucide-react";

interface DaySettingsDialogProps {
  day: DayProgress | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (date: string, targetHours: number, motorSpeed: number) => void;
}

export function DaySettingsDialog({
  day,
  open,
  onOpenChange,
  onSave,
}: DaySettingsDialogProps) {
  const [targetHours, setTargetHours] = useState(day?.targetHours ?? 1);
  const [motorSpeed, setMotorSpeed] = useState(day?.motorSpeed ?? 50);

  // Reset values when day changes
  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen && day) {
      setTargetHours(day.targetHours);
      setMotorSpeed(day.motorSpeed);
    }
    onOpenChange(isOpen);
  };

  const handleSave = () => {
    if (day) {
      onSave(day.date, targetHours, motorSpeed);
      onOpenChange(false);
    }
  };

  if (!day) return null;

  const dayName = new Date(day.date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            {dayName} Settings
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Target Hours */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <Clock className="w-4 h-4 text-primary" />
              Target Training Hours
            </Label>
            <div className="flex items-center gap-4">
              <Input
                type="number"
                min={0.5}
                max={12}
                step={0.5}
                value={targetHours}
                onChange={(e) =>
                  setTargetHours(
                    Math.min(12, Math.max(0.5, parseFloat(e.target.value) || 0.5))
                  )
                }
                className="w-24 font-mono"
              />
              <span className="text-sm text-muted-foreground">hours</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Set your training goal for this day (0.5 - 12 hours)
            </p>
          </div>

          {/* Motor Speed */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <Gauge className="w-4 h-4 text-primary" />
              Motor Speed
            </Label>
            <div className="flex items-center gap-4">
              <Slider
                value={[motorSpeed]}
                onValueChange={([value]) => setMotorSpeed(value)}
                min={10}
                max={100}
                step={5}
                className="flex-1"
              />
              <span className="w-12 text-right font-mono text-sm">
                {motorSpeed}%
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Adjust the servo motor speed for rehabilitation
            </p>
          </div>

          {/* Current Progress Info */}
          <div className="p-3 rounded-lg bg-muted/50 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Current Progress</p>
            <p className="text-sm font-mono">
              {day.actualHours}h / {day.targetHours}h completed
              {day.completed && (
                <span className="ml-2 text-primary">✓ Done</span>
              )}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Settings</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
