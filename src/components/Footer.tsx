export default function Footer() {
  return (
    <footer className="section-padding bg-background border-t border-border py-12">
      <div className="max-content">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-serif text-lg text-foreground mb-2">
              Amanya <span className="text-gold">& Co Associates</span>
            </p>
            <p className="text-xs text-muted-foreground tracking-wide">
              Nairobi · Geneva · London
            </p>
          </div>

          <div className="flex flex-wrap gap-8">
            {["Expertise", "The Firm", "Counsel", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item === "Expertise" ? "expertise" : item === "The Firm" ? "about" : item === "Contact" ? "contact" : "engagements"}`}
                className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors"
              >
                {item}
              </a>
            ))}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground/60 leading-relaxed">
            © {new Date().getFullYear()} Amanya & Company Advocates. All rights reserved.
            Attorney advertising. Prior results do not guarantee a similar outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}
