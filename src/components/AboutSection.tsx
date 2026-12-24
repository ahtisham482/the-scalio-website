import { motion } from "framer-motion";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 px-6 overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="absolute top-0 left-0 right-0 line-accent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "200px" }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="mb-12"
        >
          <span className="text-[11px] tracking-[0.2em] uppercase text-primary font-mono">
            Built by Amazon Sellers
          </span>
          <h2
            id="about-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-4 leading-[1.05]"
          >
            Why Amazon Sellers{" "}
            <span className="italic text-gradient-primary font-medium">
              Trust Us
            </span>
          </h2>
        </motion.div>

        {/* Body — empathy-first narrative */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "200px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: easeOutExpo }}
          className="max-w-3xl"
        >
          <p className="text-muted-foreground font-body text-base leading-[1.9] font-light max-w-lg mb-5">
            You&apos;ve been burned before. An agency that promised the world,
            delivered a monthly PDF, and blamed &ldquo;the algorithm.&rdquo;
            Junior VAs managing your account between 30 others. Dashboards that
            hid more than they revealed.
          </p>
          <p className="text-muted-foreground font-body text-base leading-[1.9] font-light max-w-lg mb-5">
            We built The Scalio because we were tired of it too. As Amazon
            sellers ourselves, we knew agencies could be better — senior
            strategists managing a maximum of 5 accounts. Weekly calls, not
            monthly reports. Outcomes, not excuses.
          </p>
          <p className="text-foreground/80 font-body text-base leading-[1.9] font-medium max-w-lg">
            That is still how we work. You stay because of results, not because
            of a lock-in contract.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
