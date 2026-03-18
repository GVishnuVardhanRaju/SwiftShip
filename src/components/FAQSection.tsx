import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  { q: "How long does international shipping take?", a: "Standard delivery takes 5–10 business days. Express delivery takes 1–3 business days depending on the destination." },
  { q: "Do you handle customs clearance?", a: "Yes, our freight and express plans include full customs documentation and clearance support for seamless cross-border delivery." },
  { q: "What items are restricted from shipping?", a: "Hazardous materials, perishable goods without special packaging, and items prohibited by local laws. Contact us for a full list." },
  { q: "How do I track my shipment?", a: "Simply enter your tracking number in the Track Shipment section above. You'll see real-time status updates and estimated delivery dates." },
  { q: "Can I get a refund if my package is delayed?", a: "We offer service guarantees on Express deliveries. If we miss our committed delivery time, you'll receive a shipping credit." },
];

const FAQSection = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-ocean uppercase tracking-widest">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">Frequently Asked Questions</h2>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl border border-border px-6 shadow-card">
              <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
