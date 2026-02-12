import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-charcoal-deep/70" />
      </div>

      <div className="relative z-10 max-content px-6 md:px-12 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xs md:text-sm tracking-[0.35em] uppercase text-gold mb-8"
        >
          Counsel · Clarity · Confidence
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.1] tracking-tight text-primary-foreground mb-8"
        >
          The Architecture of
          <br />
          <span className="italic">Corporate Certainty</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="font-sans text-sm md:text-base text-primary-foreground/60 max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Jenga Associates. Strategic counsel for the complexities
          of Kenyan and cross-border business.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="border border-gold bg-gold/10 text-gold px-8 py-3.5 text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-charcoal-deep transition-all duration-500"
          >
            Request a Private Consultation
          </a>
          <a
            href="#about"
            className="border border-primary-foreground/20 text-primary-foreground/70 px-8 py-3.5 text-xs tracking-[0.2em] uppercase hover:border-primary-foreground/50 hover:text-primary-foreground transition-all duration-500"
          >
            Our Approach
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
