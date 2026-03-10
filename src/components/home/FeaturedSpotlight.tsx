import { motion } from "framer-motion";
import SectionReveal from "@/components/shared/SectionReveal";

const lines = [
  "Every piece begins with a single sketch,",
  "drawn from the quiet observation of how",
  "light falls across a room at dusk.",
  "",
  "Our artisans work with sustainably sourced",
  "hardwoods, hand-selected for their grain",
  "and character. No two pieces are identical.",
  "",
  "This is furniture made to outlive trends —",
  "to be inherited, not replaced.",
];

const FeaturedSpotlight = () => (
  <section className="py-28 px-6 md:px-12 bg-secondary">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <SectionReveal>
        <div className="relative overflow-hidden rounded-sm aspect-[4/5]">
          <motion.img
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1000&q=80"
            alt="Nuvola Armchair detail"
            className="w-full h-full object-cover"
            whileInView={{ scale: [1.1, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </div>
      </SectionReveal>

      <div className="flex flex-col justify-center">
        <SectionReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">The Craft</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-10">Made by Hand,<br />Built to Last</h2>
        </SectionReveal>

        <div className="space-y-1">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: line ? 1 : 0, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`text-muted-foreground leading-relaxed ${line === "" ? "h-4" : ""}`}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <SectionReveal delay={0.6}>
          <a
            href="#"
            className="mt-10 inline-flex items-center gap-2 text-sm tracking-widest uppercase text-foreground border-b border-foreground pb-1 hover:text-accent hover:border-accent transition-colors w-fit"
          >
            Our Story
          </a>
        </SectionReveal>
      </div>
    </div>
  </section>
);

export default FeaturedSpotlight;
