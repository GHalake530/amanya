import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  { quote: "They do not merely advise; they anticipate.", source: "General Counsel, Regional Bank" },
  { quote: "The only firm in Nairobi that operates at New York standards.", source: "Partner, International Law Firm" },
  { quote: "Discretion is their currency. Precision is their craft.", source: "CEO, East African Conglomerate" },
];

const credentials = [
  "Member, Law Society of Kenya",
  "Certified Secretaries (ICPSK)",
  "Recognized by IFLR1000",
  "Ranked by The Legal 500",
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background">
      <div className="max-content" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Testimonials of Confidence</p>
        </motion.div>

        <div className="space-y-12 mb-20">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 * i }}
              className="border-l border-gold/30 pl-8 md:pl-12"
            >
              <p className="font-serif text-xl md:text-2xl text-foreground italic leading-relaxed mb-3">
                "{t.quote}"
              </p>
              <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                — {t.source}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="gold-line mb-12" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-wrap gap-x-10 gap-y-3"
        >
          {credentials.map((c, i) => (
            <span key={i} className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
              {c}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
