import { motion } from "framer-motion";
import { categories } from "@/data/products";
import SectionReveal from "@/components/shared/SectionReveal";

const CategoriesGrid = () => (
  <section className="py-28 px-6 md:px-12">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 text-center">Browse By</p>
        <h2 className="font-serif text-4xl md:text-5xl text-foreground text-center mb-14">Collections</h2>
      </SectionReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat, i) => (
          <SectionReveal key={cat.name} delay={i * 0.1}>
            <motion.div
              className="relative overflow-hidden group cursor-pointer aspect-[16/10] rounded-sm"
              whileHover="hover"
            >
              <motion.img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover"
                variants={{ hover: { scale: 1.08 } }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <h3 className="font-serif text-3xl md:text-4xl mb-2" style={{ color: "hsl(40, 33%, 96%)" }}>
                  {cat.name}
                </h3>
                <p className="text-sm tracking-widest uppercase opacity-80" style={{ color: "hsl(40, 33%, 96%)" }}>
                  {cat.count} pieces
                </p>
              </div>
            </motion.div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

export default CategoriesGrid;
