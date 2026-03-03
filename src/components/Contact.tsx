import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-card">
      <div className="max-content max-w-2xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Confidential Inquiry</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-4">
            Begin the conversation.
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            All inquiries are treated with strict confidentiality.
            You will receive a personal response within 24 hours.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="font-serif text-2xl text-foreground mb-3">Thank you.</p>
            <p className="text-sm text-muted-foreground">
              Your inquiry has been received. We will respond within 24 hours.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground focus:border-gold focus:outline-none transition-colors placeholder:text-muted-foreground/50"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                  Organisation
                </label>
                <input
                  type="text"
                  maxLength={100}
                  className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground focus:border-gold focus:outline-none transition-colors placeholder:text-muted-foreground/50"
                  placeholder="Your organisation"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                Nature of Inquiry
              </label>
              <select
                required
                className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground focus:border-gold focus:outline-none transition-colors appearance-none cursor-pointer"
              >
                <option value="" className="bg-card text-foreground">Select category</option>
                <option value="transaction" className="bg-card text-foreground">Transaction</option>
                <option value="dispute" className="bg-card text-foreground">Dispute</option>
                <option value="governance" className="bg-card text-foreground">Governance</option>
                <option value="other" className="bg-card text-foreground">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                Confidential Message
              </label>
              <textarea
                required
                maxLength={1000}
                rows={4}
                className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground focus:border-gold focus:outline-none transition-colors resize-none placeholder:text-muted-foreground/50"
                placeholder="Describe your matter briefly"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="border border-gold bg-gold/10 text-gold px-10 py-3.5 text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-charcoal-deep transition-all duration-500"
              >
                Submit Inquiry
              </button>
            </div>
          </motion.form>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-border"
        >
          <div className="grid sm:grid-cols-3 gap-6 text-xs text-muted-foreground">
            <div>
              <p className="tracking-[0.15em] uppercase text-gold/60 mb-2">Address</p>
              <p>Uchumi House, 9th Floor</p>
              <p>Nairobi, Kenya</p>
            </div>
            <div>
              <p className="tracking-[0.15em] uppercase text-gold/60 mb-2">Contact</p>
              <p>+254 729 232 801</p>
              <p>info@Amanya&coassociates.co.ke</p>
            </div>
            <div>
              <p className="tracking-[0.15em] uppercase text-gold/60 mb-2">Hours</p>
              <p>By appointment.</p>
              <p>We do not encourage walk-ins.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
