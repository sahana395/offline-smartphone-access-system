import { ReactNode } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  trend: string;
  variant?: "primary" | "success" | "warning" | "neutral";
}

const MetricCard = ({ title, value, icon, trend, variant = "neutral" }: MetricCardProps) => {
  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "border-primary/30 bg-primary/5";
      case "success":
        return "border-success/30 bg-success/5";
      case "warning":
        return "border-warning/30 bg-warning/5";
      default:
        return "border-border/50";
    }
  };

  const getIconColor = () => {
    switch (variant) {
      case "primary":
        return "text-primary";
      case "success":
        return "text-success";
      case "warning":
        return "text-warning";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className={`glass-card p-6 rounded-xl border transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(30,224,218,0.2)] ${getVariantStyles()}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg bg-card ${getIconColor()}`}>
          {icon}
        </div>
      </div>
      
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground font-medium">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Minus className="w-4 h-4" />
          <span>{trend}</span>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
