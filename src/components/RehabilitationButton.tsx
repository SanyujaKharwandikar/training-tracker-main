import { useState, useCallback } from "react";
import { Play, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getApiUrl } from "@/hooks/useTrainingData";

interface RehabilitationButtonProps {
  className?: string;
}

export function RehabilitationButton({ className }: RehabilitationButtonProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleRehabilitation = useCallback(async () => {
    setLoading(true);
    try {
      const action = isRunning ? "stop" : "start";
      const response = await fetch(`${getApiUrl()}/rehabilitation?action=${action}`, {
        method: "POST",
      });
      
      if (response.ok) {
        setIsRunning(!isRunning);
      } else {
        console.error("Failed to toggle rehabilitation");
      }
    } catch (err) {
      console.error("Rehabilitation control error:", err);
    } finally {
      setLoading(false);
    }
  }, [isRunning]);

  return (
    <Button
      onClick={toggleRehabilitation}
      disabled={loading}
      className={`w-full h-14 text-base font-medium ${
        isRunning 
          ? "bg-destructive hover:bg-destructive/90 text-destructive-foreground" 
          : "bg-primary hover:bg-primary/90 text-primary-foreground"
      } ${className}`}
    >
      {isRunning ? (
        <>
          <Square className="w-5 h-5 mr-2 fill-current" />
          Stop Rehabilitation
        </>
      ) : (
        <>
          <Play className="w-5 h-5 mr-2 fill-current" />
          Start Rehabilitation (Replay Saved Motion)
        </>
      )}
    </Button>
  );
}
