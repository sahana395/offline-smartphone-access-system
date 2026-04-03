import { useState } from "react";
import { Smartphone, Wifi, Bluetooth, Radio, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface ConnectDeviceProps {
  onConnect: (deviceInfo: {
    name: string;
    type: string;
    connection: string;
  }) => void;
}

const ConnectDevice = ({ onConnect }: ConnectDeviceProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<string>("");
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  const connectionMethods = [
    {
      id: "wifi-direct",
      name: "Wi-Fi Direct",
      icon: <Wifi className="w-6 h-6" />,
      description: "High-speed, best for large files",
      range: "Up to 200m",
    },
    {
      id: "bluetooth",
      name: "Bluetooth",
      icon: <Bluetooth className="w-6 h-6" />,
      description: "Medium speed, balanced",
      range: "Up to 10m",
    },
    {
      id: "nfc",
      name: "NFC",
      icon: <Radio className="w-6 h-6" />,
      description: "Quick pairing, short range",
      range: "Up to 10cm",
    },
  ];

  const handleConnect = () => {
    if (!selectedMethod) {
      toast({
        title: "Select a connection method",
        description: "Please choose how you want to connect your device",
        variant: "destructive",
      });
      return;
    }

    setIsConnecting(true);

    // Simulate connection process
    setTimeout(() => {
      onConnect({
        name: "My Smartphone",
        type: "Android Device",
        connection: selectedMethod,
      });

      toast({
        title: "Device Connected",
        description: "Your smartphone is now connected and syncing",
      });

      setIsConnecting(false);
      setIsOpen(false);
      setSelectedMethod("");
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_40px_rgba(30,224,218,0.3)]">
          <Smartphone className="w-5 h-5 mr-2" />
          Connect Device
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md glass-card">
        <DialogHeader>
          <DialogTitle>Connect Your Device</DialogTitle>
          <DialogDescription>
            Choose a connection method to link your smartphone
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {connectionMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`w-full glass-card p-4 rounded-lg border-2 transition-all duration-300 text-left hover:shadow-[0_0_20px_rgba(30,224,218,0.2)] ${
                selectedMethod === method.id
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  selectedMethod === method.id ? "bg-primary/20" : "bg-primary/10"
                }`}>
                  {method.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold">{method.name}</h4>
                    {selectedMethod === method.id && (
                      <Check className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {method.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Range: {method.range}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <Button
          onClick={handleConnect}
          disabled={isConnecting || !selectedMethod}
          className="w-full bg-primary hover:bg-primary/90"
        >
          {isConnecting ? (
            <>
              <div className="w-4 h-4 border-2 border-primary-foreground/20 border-t-primary-foreground rounded-full animate-spin mr-2" />
              Connecting...
            </>
          ) : (
            "Connect Device"
          )}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default ConnectDevice;
