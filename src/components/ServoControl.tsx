import { useState, useRef, useCallback, useEffect } from "react";
import { ESP32_API_URL } from "@/hooks/useTrainingData";

export function ServoControl() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [direction, setDirection] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastDirectionRef = useRef<string | null>(null);

  const maxDistance = 50;

  const sendCommand = useCallback(async (dir: string | null) => {
    if (dir === lastDirectionRef.current) return;
    lastDirectionRef.current = dir;
    
    try {
      await fetch(`${ESP32_API_URL}/servo?dir=${dir || "stop"}`, {
        method: "POST",
      });
    } catch (err) {
      console.error("Servo control error:", err);
    }
  }, []);

  const getDirection = useCallback((x: number, y: number): string | null => {
    const distance = Math.sqrt(x * x + y * y);
    if (distance < 15) return null;

    const angle = Math.atan2(-y, x) * (180 / Math.PI);
    
    if (angle >= -45 && angle < 45) return "right";
    if (angle >= 45 && angle < 135) return "up";
    if (angle >= -135 && angle < -45) return "down";
    return "left";
  }, []);

  const handleMove = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current || !isDragging) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let x = clientX - centerX;
    let y = clientY - centerY;

    const distance = Math.sqrt(x * x + y * y);
    if (distance > maxDistance) {
      x = (x / distance) * maxDistance;
      y = (y / distance) * maxDistance;
    }

    setPosition({ x, y });
    const dir = getDirection(x, y);
    setDirection(dir);
    sendCommand(dir);
  }, [isDragging, getDirection, sendCommand]);

  const handleStart = useCallback((clientX: number, clientY: number) => {
    setIsDragging(true);
    handleMove(clientX, clientY);
  }, [handleMove]);

  const handleEnd = useCallback(() => {
    setIsDragging(false);
    setPosition({ x: 0, y: 0 });
    setDirection(null);
    sendCommand(null);
  }, [sendCommand]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onEnd = () => handleEnd();

    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onEnd);
      window.addEventListener("touchmove", onTouchMove);
      window.addEventListener("touchend", onEnd);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onEnd);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onEnd);
    };
  }, [isDragging, handleMove, handleEnd]);

  return (
    <div className="p-4 rounded-lg bg-card border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground">Servo Control</h3>
        {direction && (
          <span className="text-xs font-mono text-primary uppercase px-2 py-1 bg-primary/10 rounded">
            {direction}
          </span>
        )}
      </div>

      {/* Joystick */}
      <div className="flex justify-center">
        <div
          ref={containerRef}
          className="relative w-32 h-32 rounded-full bg-muted/50 border-2 border-border cursor-pointer select-none"
          onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
          onTouchStart={(e) => {
            if (e.touches[0]) handleStart(e.touches[0].clientX, e.touches[0].clientY);
          }}
        >
          {/* Direction indicators */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="absolute top-2 text-xs text-muted-foreground">↑</div>
            <div className="absolute bottom-2 text-xs text-muted-foreground">↓</div>
            <div className="absolute left-2 text-xs text-muted-foreground">←</div>
            <div className="absolute right-2 text-xs text-muted-foreground">→</div>
          </div>

          {/* Joystick knob */}
          <div
            className="absolute w-12 h-12 rounded-full bg-primary shadow-lg transition-shadow"
            style={{
              left: `calc(50% - 24px + ${position.x}px)`,
              top: `calc(50% - 24px + ${position.y}px)`,
              boxShadow: isDragging ? "0 0 20px hsl(var(--primary) / 0.5)" : undefined,
            }}
          />
        </div>
      </div>

      <p className="text-xs text-center text-muted-foreground mt-4">
        Drag to control • Release to stop
      </p>
    </div>
  );
}
