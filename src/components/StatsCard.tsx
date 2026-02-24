import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "highlight";
}

export function StatsCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon,
  variant = "default"
}: StatsCardProps) {
  return (
    <div 
      className={cn(
        "p-3 rounded-lg border",
        variant === "default" && "bg-card/50 border-border/30",
        variant === "highlight" && "bg-primary/10 border-primary/30"
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className={cn(
          "w-4 h-4",
          variant === "highlight" ? "text-primary" : "text-muted-foreground"
        )} />
        <span className="text-xs text-muted-foreground">{title}</span>
      </div>
      <p className={cn(
        "text-xl font-bold font-mono mt-1",
        variant === "highlight" ? "text-primary" : "text-foreground"
      )}>
        {value}
      </p>
      {subtitle && (
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
