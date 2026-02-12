import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    category: "Corporate Transactions",
    items: ["Mergers & Acquisitions", "Private Equity & Venture Capital", "Cross-Border Structuring"],
    desc: "Precision-engineered deal architecture from term sheet to closing.",
  },
  {
    category: "Governance & Compliance",
    items: ["Board Advisory", "Statutory Stewardship", "Regulatory Investigations"],
    desc: "Protecting institutions from the inside out.",
  },
  {
    category: "Commercial Litigation & Dispute Resolution",
    items: ["High-value commercial disputes", "Arbitration (LCIA, ICC, Nairobi)", "White-collar defense"],
    desc: "Resolving conflict with intellectual rigour and strategic restraint.",
  },
  {
    category: "Capital Markets",
    items: ["Debt & Equity Listings", "Securities Compliance"],
    desc: "Navigating the regulatory architecture of public and private capital.",
  },
];

export default function Services() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="expertise" className="section-padding bg-card">
      <div className="max-content" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Areas of Distinction</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground leading-tight">
            Expertise without
            <br />
            <span className="italic">exhibition.</span>
          </h2>
        </motion.div>

        <div className="space-y-0">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full text-left py-6 border-b border-border group"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl md:text-2xl text-foreground group-hover:text-gold transition-colors duration-300">
                    {service.category}
                  </h3>
                  <span className="text-muted-foreground text-xl transition-transform duration-300" style={{ transform: expanded === i ? "rotate(45deg)" : "rotate(0deg)" }}>
                    +
                  </span>
                </div>

                {/* Hover line */}
                <div className="h-px bg-gold/0 group-hover:bg-gold/30 transition-all duration-500 mt-2 origin-left" style={{ transform: `scaleX(${expanded === i ? 1 : 0})` }} />
              </button>

              <motion.div
                initial={false}
                animate={{ height: expanded === i ? "auto" : 0, opacity: expanded === i ? 1 : 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="py-6 pl-4 md:pl-8">
                  <p className="text-sm text-muted-foreground mb-4 max-w-lg">{service.desc}</p>
                  <div className="flex flex-wrap gap-x-8 gap-y-2">
                    {service.items.map((item, j) => (
                      <span key={j} className="text-xs tracking-[0.15em] uppercase text-foreground/70">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
