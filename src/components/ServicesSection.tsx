import { motion } from "framer-motion";
import { Zap, Package, Ship, ShoppingCart } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Express Delivery",
    description: "Next-day and same-day delivery to major cities worldwide. Priority handling for urgent packages.",
  },
  {
    icon: Package,
    title: "Standard Delivery",
    description: "Cost-effective international shipping with reliable transit times and full tracking support.",
  },
  {
    icon: Ship,
    title: "Freight Shipping",
    description: "Full container and partial load solutions for large-scale commercial shipments across the globe.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Integrated logistics for online stores. Returns management, warehousing, and last-mile delivery.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-ocean uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">Our Services</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Comprehensive logistics solutions tailored for businesses and individuals worldwide.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-2xl p-7 shadow-card hover:shadow-elevated transition-all duration-300 border border-border hover:border-ocean/30"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:shadow-glow transition-shadow">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
