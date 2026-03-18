import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Search, FileText, Shield, Clock, Globe, Truck } from "lucide-react";

const features = [
  { icon: Shield, label: "Insured Shipping" },
  { icon: Clock, label: "On-Time Guarantee" },
  { icon: Globe, label: "190+ Countries" },
  { icon: Truck, label: "Door-to-Door" },
];

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0">
        
        {/* Video (hidden on small screens) */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover brightness-110 contrast-110"
        >
          <source src="/intro.mp4" type="video/mp4" />
        </video>

        {/* Mobile fallback image */}
        <div className="absolute inset-0 sm:hidden bg-[url('/hero-mobile.jpg')] bg-cover bg-center" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
</div>

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-ocean/20"
          style={{ left: `${15 + i * 18}%`, top: `${20 + i * 12}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Content */}
      <div className="container relative z-10 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-ocean/20 text-ocean border border-ocean/30 mb-5 sm:mb-6 backdrop-blur-sm"
          >
            ✨ Trusted by 10,000+ businesses worldwide
          </motion.span>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold text-navy-foreground leading-[1.1] mb-5 sm:mb-6">
            Fast & Reliable{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean to-sky">
              International Courier
            </span>{" "}
            Services
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-navy-foreground/70 mb-6 sm:mb-8 max-w-2xl leading-relaxed">
            Delivering your parcels worldwide with speed and care. Track, ship, and manage your deliveries across 190+ countries with real-time visibility.
          </p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-10"
          >
            {features.map((feat, i) => (
              <motion.div
                key={feat.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-foreground/5 border border-navy-foreground/10 backdrop-blur-sm text-xs sm:text-sm text-navy-foreground/80"
              >
                <feat.icon className="w-4 h-4 text-ocean" />
                {feat.label}
              </motion.div>
            ))}
          </motion.div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="hero"
                size="lg"
                className="text-sm sm:text-base px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
              >
                <Search className="w-5 h-5 mr-2" />
                Track Your Shipment
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="heroOutline"
                size="lg"
                className="text-sm sm:text-base px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
              >
                <FileText className="w-5 h-5 mr-2" />
                Request a Quote
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16 md:mt-20 p-4 sm:p-6 md:p-8 rounded-2xl bg-navy-foreground/5 backdrop-blur-md border border-navy-foreground/10"
        >
          {[
            { value: "190+", label: "Countries Served" },
            { value: "2M+", label: "Packages Delivered" },
            { value: "99.8%", label: "On-Time Delivery" },
            { value: "24/7", label: "Customer Support" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-xl sm:text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-ocean to-sky">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-navy-foreground/60 mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;