import { Phone, MessageSquare, FileText, Clock } from "lucide-react";

interface ActivityItem {
  type: "call" | "message" | "file";
  title: string;
  time: string;
  details: string;
}

const ActivityTimeline = () => {
  const activities: ActivityItem[] = [
    {
      type: "file",
      title: "File Transfer Completed",
      time: "2 minutes ago",
      details: "presentation.pdf (2.4 MB)",
    },
    {
      type: "call",
      title: "Incoming Call",
      time: "15 minutes ago",
      details: "Duration: 5m 32s",
    },
    {
      type: "message",
      title: "New Message",
      time: "1 hour ago",
      details: "Hey, did you get my email?",
    },
    {
      type: "file",
      title: "File Transfer Completed",
      time: "2 hours ago",
      details: "vacation_photos.zip (145 MB)",
    },
    {
      type: "call",
      title: "Outgoing Call",
      time: "3 hours ago",
      details: "Duration: 12m 04s",
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "call":
        return <Phone className="w-4 h-4" />;
      case "message":
        return <MessageSquare className="w-4 h-4" />;
      case "file":
        return <FileText className="w-4 h-4" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case "call":
        return "bg-primary/10 text-primary border-primary/20";
      case "message":
        return "bg-success/10 text-success border-success/20";
      case "file":
        return "bg-warning/10 text-warning border-warning/20";
    }
  };

  return (
    <div className="glass-card p-8 rounded-xl">
      <h3 className="text-2xl font-bold mb-6">Recent Activity</h3>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex gap-4 relative">
            {/* Timeline Line */}
            {index !== activities.length - 1 && (
              <div className="absolute left-6 top-12 bottom-0 w-px bg-border" />
            )}

            {/* Icon */}
            <div className={`w-12 h-12 rounded-lg border flex items-center justify-center flex-shrink-0 ${getColor(activity.type)}`}>
              {getIcon(activity.type)}
            </div>

            {/* Content */}
            <div className="flex-1 glass-card p-4 rounded-lg border border-border/50">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold">{activity.title}</h4>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{activity.time}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{activity.details}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityTimeline;
