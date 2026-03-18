import { motion } from "framer-motion";
import { Globe, Target, Eye } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-ocean uppercase tracking-widest">About Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">Connecting the World, One Parcel at a Time</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To provide fast, affordable, and reliable courier services that empower businesses and individuals to connect globally without barriers.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To become the most trusted international logistics partner, known for innovation, sustainability, and customer-first service.",
            },
            {
              icon: Globe,
              title: "Global Reach",
              text: "With hubs in 50+ countries and partnerships across 190+ nations, we ensure your packages reach any corner of the world.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-5 shadow-glow">
                <item.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl overflow-hidden border border-border shadow-card"
        >
          <iframe
            title="Global Coverage Map"
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d60000000!2d10!3d20!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1710000000000"
            className="w-full h-72 md:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
