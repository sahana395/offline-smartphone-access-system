import { Smartphone, Phone, MessageSquare, FileText, Signal } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface PhonePreviewProps {
  deviceName: string;
  isConnected: boolean;
  callsCount: number;
  messagesCount: number;
  filesCount: number;
}

const PhonePreview = ({ 
  deviceName, 
  isConnected, 
  callsCount, 
  messagesCount, 
  filesCount 
}: PhonePreviewProps) => {
  return (
    <div className="glass-card p-8 rounded-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold">Device Preview</h3>
        <Badge className={isConnected ? "bg-success/10 text-success border-success/20" : "bg-muted/10 text-muted-foreground border-border"}>
          {isConnected && <span className="w-2 h-2 rounded-full bg-success mr-2 animate-pulse" />}
          {isConnected ? "Connected" : "Disconnected"}
        </Badge>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Phone Screen Mockup */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            {/* Phone Frame */}
            <div className="w-[280px] h-[560px] bg-card border-4 border-foreground/20 rounded-[2.5rem] shadow-2xl overflow-hidden relative">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-background rounded-b-2xl z-10" />
              
              {/* Screen Content */}
              <div className="w-full h-full bg-gradient-to-br from-background via-card to-background p-6 pt-8">
                {/* Status Bar */}
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-8">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <Signal className="w-3 h-3" />
                    <span>5G</span>
                  </div>
                </div>

                {/* Device Name */}
                <div className="text-center mb-8">
                  <Smartphone className="w-16 h-16 text-primary mx-auto mb-3 animate-pulse-glow" />
                  <h4 className="font-semibold text-lg">{deviceName}</h4>
                  <p className="text-xs text-muted-foreground">Connected via WiFi Direct</p>
                </div>

                {/* Quick Stats */}
                <div className="space-y-3">
                  <div className="glass-card p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary" />
                      <span className="text-sm">Calls</span>
                    </div>
                    <span className="font-semibold text-primary">{callsCount}</span>
                  </div>

                  <div className="glass-card p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-primary" />
                      <span className="text-sm">Messages</span>
                    </div>
                    <span className="font-semibold text-primary">{messagesCount}</span>
                  </div>

                  <div className="glass-card p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" />
                      <span className="text-sm">Files</span>
                    </div>
                    <span className="font-semibold text-primary">{filesCount}</span>
                  </div>
                </div>

                {/* Activity Indicator */}
                {isConnected && (
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glass-card p-3 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-xs text-muted-foreground">Syncing data...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Glow Effect */}
            {isConnected && (
              <div className="absolute inset-0 -z-10 blur-3xl opacity-30">
                <div className="w-full h-full bg-primary rounded-[2.5rem]" />
              </div>
            )}
          </div>
        </div>

        {/* Analytics Panel */}
        <div className="flex-1 space-y-4">
          <div className="glass-card p-6 rounded-xl border border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold">Call Activity</h4>
                <p className="text-sm text-muted-foreground">Last 7 days</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Calls</span>
                <span className="font-semibold">{callsCount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Incoming</span>
                <span className="text-success">{Math.floor(callsCount * 0.6)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Outgoing</span>
                <span className="text-primary">{Math.floor(callsCount * 0.4)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Avg Duration</span>
                <span>4m 32s</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl border border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold">Message Activity</h4>
                <p className="text-sm text-muted-foreground">Last 7 days</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Messages</span>
                <span className="font-semibold">{messagesCount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sent</span>
                <span className="text-primary">{Math.floor(messagesCount * 0.55)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Received</span>
                <span className="text-success">{Math.floor(messagesCount * 0.45)}</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl border border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold">File Transfers</h4>
                <p className="text-sm text-muted-foreground">Last 7 days</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Files</span>
                <span className="font-semibold">{filesCount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Size</span>
                <span className="text-primary">2.4 GB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Avg Speed</span>
                <span>28.4 MB/s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhonePreview;
