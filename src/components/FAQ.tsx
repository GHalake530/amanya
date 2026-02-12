import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What is your typical engagement structure?", a: "We tailor each engagement to the client's specific needs. After an initial conflict-clearance and deep-dive counsel session, we present a bespoke engagement proposal with transparent terms, scope, and fee structure." },
  { q: "Do you represent clients outside Kenya?", a: "Yes. We regularly advise multinational corporations, foreign investors, and cross-border transactions across East Africa and beyond. Our expertise bridges Kenyan law with international commercial frameworks." },
  { q: "How do you protect client confidentiality?", a: "Confidentiality is foundational—not optional. All inquiries, engagements, and communications are treated with the strictest confidence. Our conflict-check and information-barrier protocols meet international standards." },
  { q: "What is your conflict-check process?", a: "Every prospective engagement undergoes a rigorous conflict-clearance within 24 hours. We maintain comprehensive records and implement information barriers where necessary to ensure the integrity of our counsel." },
  { q: "Do you offer pro bono counsel?", a: "We believe in the profession's duty to access to justice. We selectively undertake pro bono engagements in matters of significant public interest, governance reform, and human rights." },
];

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background">
      <div className="max-content max-w-3xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Clarifications</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground">
            Frequently asked.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Accordion type="single" collapsible className="space-y-0">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-b border-border">
                <AccordionTrigger className="py-6 text-left font-serif text-lg text-foreground hover:text-gold transition-colors duration-300 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
