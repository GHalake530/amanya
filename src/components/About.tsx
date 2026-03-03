import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const values = [
  { word: "Precision", desc: "Every word, every clause, every strategy—measured." },
  { word: "Discretion", desc: "Your confidence is our obligation, not our option." },
  { word: "Intellectual Courage", desc: "We challenge assumptions—including yours." },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-card">
      <div className="max-content" ref={ref}>
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">The Partnership</p>
              <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground leading-tight mb-8">
                Founded on
                <br />
                <span className="italic">conviction.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-5"
            >
              <p className="text-sm text-muted-foreground leading-relaxed">
                Amanya & Company Advocates was founded on the conviction that Kenyan corporate law
                could be practiced with global rigour and local wisdom. No puffery.
                No heroic origin myths. Just a quiet commitment to excellence sustained
                over 15 years of distinguished service.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We operate at the intersection of law and commerce. Our advice is not
                just legally sound—it is commercially intelligent. We serve from
                Uchumi House, 9th Floor, Nairobi, with a reach that extends across
                borders and jurisdictions.
              </p>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mb-12"
            >
              <p className="text-xs tracking-[0.3em] uppercase text-gold mb-6">Our Values</p>
            </motion.div>

            <div className="space-y-10">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + 0.15 * i }}
                >
                  <h3 className="font-serif text-2xl text-foreground mb-2">{v.word}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                  {i < values.length - 1 && <div className="mt-6 h-px bg-border" />}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
