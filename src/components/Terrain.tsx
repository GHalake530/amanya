import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const challenges = [
  "Regulatory ambiguity in emerging markets.",
  "High-stakes transactions with asymmetric information.",
  "Governance exposure at board level.",
  "Cross-jurisdictional friction.",
];

const solutions = [
  { title: "Clarity from complexity", desc: "We translate legal ambiguity into commercial certainty." },
  { title: "Transaction safety", desc: "Every deal structured with surgical precision." },
  { title: "Board-level partnership", desc: "We sit beside you, not beneath you." },
  { title: "Seamless dual-lens", desc: "Deep Kenyan expertise + international commercial fluency." },
];

function AnimatedBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Terrain() {
  return (
    <section className="section-padding bg-background">
      <div className="max-content">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left — The Terrain */}
          <div>
            <AnimatedBlock>
              <p className="text-xs tracking-[0.3em] uppercase text-gold mb-6">The Terrain</p>
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-10 leading-tight">
                Your realities demand
                <br />
                <span className="italic">more than precedent.</span>
              </h2>
            </AnimatedBlock>

            <div className="space-y-6">
              {challenges.map((c, i) => (
                <AnimatedBlock key={i} delay={0.1 * i}>
                  <div className="flex items-start gap-4 group">
                    <span className="block w-1.5 h-1.5 rounded-full bg-gold/40 mt-2 shrink-0 group-hover:bg-gold transition-colors" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{c}</p>
                  </div>
                </AnimatedBlock>
              ))}
            </div>
          </div>

          {/* Right — The Counsel */}
          <div>
            <AnimatedBlock>
              <p className="text-xs tracking-[0.3em] uppercase text-gold mb-6">The Counsel</p>
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-10 leading-tight">
                Our intervention is
                <br />
                <span className="italic">by design, not default.</span>
              </h2>
            </AnimatedBlock>

            <div className="space-y-8">
              {solutions.map((s, i) => (
                <AnimatedBlock key={i} delay={0.1 * i}>
                  <div>
                    <h3 className="font-serif text-lg text-foreground mb-1">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </AnimatedBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
