import { useState } from "react";
import { Activity, Cpu, HardDrive, Wifi } from "lucide-react";
import DeviceCard from "./DeviceCard";
import MetricCard from "./MetricCard";
import NetworkTopology from "./NetworkTopology";
import PhonePreview from "./PhonePreview";
import ConnectDevice from "./ConnectDevice";
import ActivityTimeline from "./ActivityTimeline";

const Dashboard = () => {
  const [connectedDevice, setConnectedDevice] = useState<{
    name: string;
    type: string;
    connection: string;
  } | null>(null);

  // Mock analytics data - in real app this would come from device
  const phoneAnalytics = {
    calls: 47,
    messages: 234,
    files: 89,
  };
  const mockDevices = [
    {
      name: "Primary Phone",
      type: "Samsung Galaxy S23",
      connection: "wifi-direct" as const,
      battery: 87,
      signal: 95,
      status: "active" as const,
      transferSpeed: "45.2 MB/s"
    },
    {
      name: "Secondary Device",
      type: "iPhone 14 Pro",
      connection: "bluetooth" as const,
      battery: 65,
      signal: 82,
      status: "transferring" as const,
      transferSpeed: "12.8 MB/s"
    },
    {
      name: "Backup Phone",
      type: "Google Pixel 8",
      connection: "nfc" as const,
      battery: 92,
      signal: 78,
      status: "idle" as const,
    }
  ];

  return (
    <section className="min-h-screen py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-bold mb-4">System Dashboard</h2>
            <p className="text-muted-foreground text-lg">
              Real-time monitoring and control of your offline network
            </p>
          </div>
          <ConnectDevice onConnect={setConnectedDevice} />
        </div>

        {/* Phone Preview - Only show when device is connected */}
        {connectedDevice && (
          <div className="mb-12">
            <PhonePreview
              deviceName={connectedDevice.name}
              isConnected={true}
              callsCount={phoneAnalytics.calls}
              messagesCount={phoneAnalytics.messages}
              filesCount={phoneAnalytics.files}
            />
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <MetricCard
            title="Active Devices"
            value="3"
            icon={<Wifi className="w-5 h-5" />}
            trend="+1 from last session"
            variant="primary"
          />
          <MetricCard
            title="Network Load"
            value="42%"
            icon={<Activity className="w-5 h-5" />}
            trend="Optimal performance"
            variant="success"
          />
          <MetricCard
            title="Avg. Throughput"
            value="28.4 MB/s"
            icon={<Cpu className="w-5 h-5" />}
            trend="+12% faster"
            variant="primary"
          />
          <MetricCard
            title="Storage Sync"
            value="98.2%"
            icon={<HardDrive className="w-5 h-5" />}
            trend="2.1 GB remaining"
            variant="success"
          />
        </div>

        {/* Network Topology */}
        <div className="mb-12">
          <NetworkTopology />
        </div>

        {/* Connected Devices */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6">Connected Devices</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockDevices.map((device, index) => (
              <DeviceCard key={index} {...device} />
            ))}
          </div>
        </div>

        {/* Activity Timeline - Only show when device is connected */}
        {connectedDevice && (
          <div>
            <ActivityTimeline />
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;
