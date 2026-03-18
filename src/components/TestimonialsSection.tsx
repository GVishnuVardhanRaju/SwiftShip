import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mohammed Taha",
    role: "E-commerce Director, NovaTrend",
    text: "SwiftShip has transformed our international fulfillment. Deliveries are faster and our customer satisfaction has increased by 40%.",
    rating: 5,
  },
  {
    name: "Revanth Kumar",
    role: "Supply Chain Manager, AfriGoods",
    text: "Their freight solutions cut our shipping costs by 30%. The customs clearance support is invaluable for cross-border trade.",
    rating: 5,
  },
  {
    name: "Sabiha Shaik",
    role: "Founder, PetalBox",
    text: "Reliable, fast, and the tracking is incredible. Our customers always know exactly where their packages are.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 md:py-28 gradient-sky">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-ocean uppercase tracking-widest">Client Feedback</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">What Our Clients Say</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-7 shadow-card border border-border"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div>
                <p className="font-bold text-foreground text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
