import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionReveal from "@/components/shared/SectionReveal";

const Newsletter = () => {
  const [focused, setFocused] = useState(false);

  return (
    <section className="py-28 px-6 md:px-12">
      <div className="max-w-2xl mx-auto text-center">
        <SectionReveal>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Stay Inspired</h2>
          <p className="text-muted-foreground mb-10">
            Receive curated stories on design, craftsmanship, and new arrivals.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="relative max-w-md mx-auto">
            <motion.div
              animate={{ scaleX: focused ? 1 : 0.6, opacity: focused ? 1 : 0 }}
              className="absolute -bottom-0.5 left-0 right-0 h-px bg-accent origin-center"
              transition={{ duration: 0.4 }}
            />
            <div className="flex items-center border-b border-border">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-transparent py-4 text-sm text-foreground placeholder:text-muted-foreground outline-none"
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
              <button className="p-2 text-foreground hover:text-accent transition-colors">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default Newsletter;
