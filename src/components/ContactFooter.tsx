import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Package, Mail, Phone, MapPin, Send, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const ContactFooter = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder
    alert("Thank you! We'll be in touch soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28 gradient-sky">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-ocean uppercase tracking-widest">Get in Touch</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">Contact Us</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-5"
            >
              <Input
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-12 bg-card"
                required
              />
              <Input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-12 bg-card"
                required
              />
              <Textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="min-h-[120px] bg-card"
                required
              />
              <Button type="submit" variant="hero" size="lg" className="w-full">
                <Send className="w-4 h-4 mr-2" /> Send Message
              </Button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {[
                { icon: Phone, label: "+91 8792193435-SHIP", sub: "Mon–Fri 9AM–6PM EST" },
                { icon: Mail, label: "hello@swiftship.com", sub: "We reply within 24h" },
                { icon: MapPin, label: "123 Logistics Way, Mumbai, Maharashtra", sub: "Global HQ" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.sub}</p>
                  </div>
                </div>
              ))}
              <div className="flex gap-3 pt-4">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-ocean hover:border-ocean/30 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-navy-foreground py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-6 h-6 text-ocean" />
                <span className="font-display text-lg font-bold">SwiftShip</span>
              </div>
              <p className="text-sm text-navy-foreground/60 leading-relaxed">
                Your trusted partner for fast, reliable international courier and logistics services.
              </p>
            </div>
            {[
              {
                title: "Quick Links",
                links: ["Home", "Services", "Pricing", "About Us"],
              },
              {
                title: "Support",
                links: ["Track Shipment", "FAQ", "Contact Us", "Help Center"],
              },
              {
                title: "Legal",
                links: ["Terms of Service", "Privacy Policy", "Cookie Policy", "Shipping Policy"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-bold text-sm mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-navy-foreground/60 hover:text-navy-foreground transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="border-t border-navy-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-navy-foreground/60">Subscribe to shipping tips & updates</p>
            <form className="flex flex-col sm:flex-row gap-2 w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
              <Input
                placeholder="Enter your email"
                type="email"
                className="h-10 bg-navy-foreground/10 border-navy-foreground/20 text-navy-foreground placeholder:text-navy-foreground/40 w-full sm:w-64"
              />
              <Button variant="hero" size="default" className="w-full sm:w-auto shrink-0">Subscribe</Button>
            </form>
          </div>

          <div className="border-t border-navy-foreground/10 mt-8 pt-6 text-center text-xs text-navy-foreground/40">
            © 2026 SwiftShip International. All rights reserved.
            Built By G Vishnu Vardhan Raju.
          </div>
        </div>
      </footer>
    </>
  );
};

export default ContactFooter;
