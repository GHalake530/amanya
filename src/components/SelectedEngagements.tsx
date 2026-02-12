import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cases = [
  "Advised a pan-African private equity firm on the acquisition of a controlling stake in an East African logistics platform. Value: USD 85M.",
  "Defended a multinational extractives company in a high-profile environmental arbitration. Outcome: Confidential settlement with zero admission of liability.",
  "Structured the entry of a European fintech into three East African markets, navigating licensing, JV formation, and regulatory approvals.",
  "Represented the board of a publicly listed Kenyan bank during a contested takeover. Result: Successful defense and shareholder value preservation.",
];

export default function SelectedEngagements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="engagements" className="section-padding bg-card">
      <div className="max-content" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Selected Engagements</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground leading-tight">
            Results speak.
            <br />
            <span className="italic">Names don't.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="border border-border p-8 md:p-10 group hover:border-gold/30 transition-colors duration-500"
            >
              <p className="font-serif text-sm md:text-base text-foreground/80 leading-relaxed italic">
                "{c}"
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <a
            href="#contact"
            className="text-xs tracking-[0.2em] uppercase text-gold hover:text-gold-muted transition-colors border-b border-gold/30 pb-1"
          >
            Inquire Regarding Our Experience
          </a>
        </motion.div>
      </div>
    </section>
  );
}
