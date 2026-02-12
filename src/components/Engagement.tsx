import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  { marker: "I", title: "Inquiry & Conflict Clearance", desc: "24-hour discreet acknowledgment." },
  { marker: "II", title: "Deep-Dive Counsel Session", desc: "2-hour strategic diagnosis." },
  { marker: "III", title: "Bespoke Engagement Proposal", desc: "Tailored scope, transparent terms." },
  { marker: "IV", title: "Execution & Partnership", desc: "Rigorous, responsive delivery." },
  { marker: "V", title: "Continuous Counsel", desc: "An enduring retainer relationship." },
];

export default function Engagement() {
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
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">The Engagement Architecture</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground leading-tight">
            A deliberate path
            <br />
            <span className="italic">to partnership.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-border" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                className="relative"
              >
                {/* Marker dot */}
                <div className="hidden md:flex w-4 h-4 rounded-full border border-gold/40 bg-background items-center justify-center mb-8 relative z-10">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                </div>

                <p className="font-serif text-gold/60 text-sm mb-2">{step.marker}</p>
                <h3 className="font-serif text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
