import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Standard",
    price: "Rs.926",
    unit: "per kg",
    description: "Reliable international shipping for individuals.",
    features: ["5–10 business days", "Full tracking", "Insurance up to Rs.500", "Signature confirmation"],
    popular: false,
  },
  {
    name: "Express",
    price: "Rs.1999",
    unit: "per kg",
    description: "Fast delivery for time-sensitive packages.",
    features: ["1–3 business days", "Priority handling", "Insurance up to Rs.2,000", "Live GPS tracking", "Dedicated support"],
    popular: true,
  },
  {
    name: "Freight",
    price: "Custom",
    unit: "quote",
    description: "Scalable solutions for bulk commercial shipping.",
    features: ["Flexible transit", "Volume discounts", "Full insurance", "Customs clearance", "Account manager"],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-ocean uppercase tracking-widest">Transparent Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">Shipping Rates</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Simple, competitive pricing for international deliveries. No hidden fees.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 border transition-all duration-300 ${
                plan.popular
                  ? "gradient-primary text-primary-foreground shadow-glow border-transparent scale-105"
                  : "bg-card text-card-foreground shadow-card border-border hover:shadow-elevated hover:border-ocean/30"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className={`text-sm mb-5 ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className={`text-sm ml-1 ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  /{plan.unit}
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className={`w-4 h-4 shrink-0 ${plan.popular ? "text-accent" : "text-ocean"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.popular ? "heroOutline" : "hero"}
                className="w-full"
                size="lg"
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
