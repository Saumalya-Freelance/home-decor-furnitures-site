import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/products";
import SectionReveal from "@/components/shared/SectionReveal";

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-28 px-6 md:px-12 bg-secondary">
      <div className="max-w-3xl mx-auto text-center">
        <SectionReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">What They Say</p>
        </SectionReveal>

        <div className="min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <blockquote className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed italic mb-8">
                "{testimonials[current].quote}"
              </blockquote>
              <p className="text-sm font-medium text-foreground">{testimonials[current].author}</p>
              <p className="text-xs text-muted-foreground mt-1">{testimonials[current].title}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-0.5 transition-all duration-500 ${
                i === current ? "w-8 bg-foreground" : "w-4 bg-border"
              }`}
            />
          ))}
        </div>

        {/* Press logos placeholder */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-10 opacity-30">
          {["Architectural Digest", "Elle Decor", "Wallpaper*", "Dezeen"].map((name) => (
            <span key={name} className="text-xs tracking-widest uppercase text-foreground">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
