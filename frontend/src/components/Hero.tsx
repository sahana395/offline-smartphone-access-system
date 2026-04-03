import { Shield, Network, Zap, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-float">
          <Lock className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary font-medium">End-to-End Encrypted</span>
        </div>
        
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
          Offline Smartphone
          <br />
          <span className="gradient-primary bg-clip-text text-transparent">Access System</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
          Complete digital autonomy with intelligent multi-device synchronization, adaptive connectivity, and military-grade encryption. Access everything, anywhere, without internet.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 shadow-[0_0_40px_rgba(30,224,218,0.3)]">
            Launch Dashboard
          </Button>
          <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10 text-lg px-8 py-6">
            View Documentation
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="glass-card p-6 rounded-xl hover:shadow-[0_10px_40px_-10px_rgba(30,224,218,0.3)] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Network className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Multi-Device Mesh</h3>
            <p className="text-sm text-muted-foreground">
              Connect multiple devices simultaneously with intelligent network topology
            </p>
          </div>
          
          <div className="glass-card p-6 rounded-xl hover:shadow-[0_10px_40px_-10px_rgba(30,224,218,0.3)] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Smart Auto-Switch</h3>
            <p className="text-sm text-muted-foreground">
              Automatically switches between Wi-Fi Direct, Bluetooth, and NFC
            </p>
          </div>
          
          <div className="glass-card p-6 rounded-xl hover:shadow-[0_10px_40px_-10px_rgba(30,224,218,0.3)] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">AES-256 Encryption</h3>
            <p className="text-sm text-muted-foreground">
              Military-grade end-to-end encryption with local key exchange
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
