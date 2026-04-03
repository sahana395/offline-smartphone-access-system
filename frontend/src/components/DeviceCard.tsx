import { Smartphone, Wifi, Bluetooth, Radio, Battery, Signal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface DeviceCardProps {
  name: string;
  type: string;
  connection: "wifi-direct" | "bluetooth" | "nfc";
  battery: number;
  signal: number;
  status: "active" | "idle" | "transferring";
  transferSpeed?: string;
}

const DeviceCard = ({ 
  name, 
  type, 
  connection, 
  battery, 
  signal, 
  status,
  transferSpeed 
}: DeviceCardProps) => {
  const getConnectionIcon = () => {
    switch (connection) {
      case "wifi-direct":
        return <Wifi className="w-4 h-4" />;
      case "bluetooth":
        return <Bluetooth className="w-4 h-4" />;
      case "nfc":
        return <Radio className="w-4 h-4" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "active":
        return "bg-success/10 text-success border-success/20";
      case "transferring":
        return "bg-primary/10 text-primary border-primary/20";
      default:
        return "bg-muted/10 text-muted-foreground border-border";
    }
  };

  return (
    <div className="glass-card p-6 rounded-xl hover:shadow-[0_10px_40px_-10px_rgba(30,224,218,0.3)] transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Smartphone className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">{name}</h3>
            <p className="text-sm text-muted-foreground">{type}</p>
          </div>
        </div>
        <Badge className={getStatusColor()}>
          {status === "transferring" && <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />}
          {status}
        </Badge>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            {getConnectionIcon()}
            <span className="capitalize">{connection.replace("-", " ")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Signal className="w-4 h-4 text-primary" />
            <span>{signal}%</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Battery className="w-4 h-4" />
              <span>Battery</span>
            </div>
            <span>{battery}%</span>
          </div>
          <Progress value={battery} className="h-2" />
        </div>

        {transferSpeed && (
          <div className="pt-2 border-t border-border/50">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Transfer Speed</span>
              <span className="text-primary font-medium">{transferSpeed}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeviceCard;
