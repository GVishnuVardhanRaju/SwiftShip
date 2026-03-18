import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, CheckCircle2, Package, Truck, MapPin } from "lucide-react";

const mockSteps = [
  { icon: CheckCircle2, label: "Order Confirmed", date: "Mar 12, 2026 — 10:30 AM", done: true },
  { icon: Package, label: "Package Picked Up", date: "Mar 12, 2026 — 2:15 PM", done: true },
  { icon: Truck, label: "In Transit", date: "Mar 14, 2026 — 8:00 AM", done: true },
  { icon: MapPin, label: "Out for Delivery", date: "Estimated: Mar 16, 2026", done: false },
];

const TrackingSection = () => {
  const [trackingId, setTrackingId] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) setShowResult(true);
  };

  return (
    <section id="tracking" className="py-20 md:py-28 gradient-sky">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-ocean uppercase tracking-widest">Real-Time Updates</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">Track Your Shipment</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Enter your tracking number to get instant status updates on your package.
          </p>
        </motion.div>

        <form onSubmit={handleTrack} className="max-w-2xl mx-auto flex gap-3">
          <Input
            placeholder="Enter tracking number (e.g., SS-2026-XXXXX)"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            className="h-13 text-base bg-card"
          />
          <Button type="submit" variant="hero" size="lg" className="shrink-0">
            <Search className="w-5 h-5 mr-1" /> Track
          </Button>
        </form>

        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto mt-10 bg-card rounded-2xl p-8 shadow-elevated border border-border"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-foreground">Tracking: {trackingId}</h3>
              <span className="text-sm font-semibold text-success bg-success/10 px-3 py-1 rounded-full">In Transit</span>
            </div>
            <div className="space-y-0">
              {mockSteps.map((step, i) => (
                <div key={step.label} className="flex gap-4 items-start">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.done ? "gradient-primary" : "bg-muted"}`}>
                      <step.icon className={`w-5 h-5 ${step.done ? "text-primary-foreground" : "text-muted-foreground"}`} />
                    </div>
                    {i < mockSteps.length - 1 && (
                      <div className={`w-0.5 h-10 ${step.done ? "bg-primary" : "bg-border"}`} />
                    )}
                  </div>
                  <div className="pt-1.5">
                    <p className={`font-semibold ${step.done ? "text-foreground" : "text-muted-foreground"}`}>{step.label}</p>
                    <p className="text-sm text-muted-foreground">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default TrackingSection;
