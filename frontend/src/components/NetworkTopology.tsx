const NetworkTopology = () => {
  return (
    <div className="glass-card p-8 rounded-xl">
      <h3 className="text-2xl font-bold mb-6">Network Topology</h3>
      
      <div className="relative h-96 flex items-center justify-center">
        {/* Central Hub */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center animate-pulse-glow">
              <div className="w-16 h-16 rounded-full bg-primary/40 border-2 border-primary flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-primary" />
              </div>
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <p className="text-sm font-medium">Central Hub</p>
            </div>
          </div>
        </div>

        {/* Connected Devices */}
        {[
          { angle: 0, label: "Device 1", status: "active" },
          { angle: 120, label: "Device 2", status: "transferring" },
          { angle: 240, label: "Device 3", status: "idle" },
        ].map((device, index) => {
          const radius = 140;
          const x = Math.cos((device.angle * Math.PI) / 180) * radius;
          const y = Math.sin((device.angle * Math.PI) / 180) * radius;
          
          return (
            <div
              key={index}
              className="absolute top-1/2 left-1/2"
              style={{
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
              }}
            >
              {/* Connection Line */}
              <svg
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                  width: `${Math.abs(x) * 2}px`,
                  height: `${Math.abs(y) * 2}px`,
                }}
              >
                <line
                  x1={x > 0 ? 0 : Math.abs(x) * 2}
                  y1={y > 0 ? 0 : Math.abs(y) * 2}
                  x2={x > 0 ? Math.abs(x) * 2 : 0}
                  y2={y > 0 ? Math.abs(y) * 2 : 0}
                  stroke="hsl(var(--primary))"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.3"
                />
              </svg>

              {/* Device Node */}
              <div className="relative">
                <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center ${
                  device.status === "transferring" 
                    ? "bg-primary/20 border-primary animate-pulse" 
                    : device.status === "active"
                    ? "bg-success/20 border-success"
                    : "bg-muted/20 border-muted"
                }`}>
                  <div className={`w-8 h-8 rounded-full ${
                    device.status === "transferring"
                      ? "bg-primary"
                      : device.status === "active"
                      ? "bg-success"
                      : "bg-muted"
                  }`} />
                </div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <p className="text-xs text-muted-foreground">{device.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NetworkTopology;
