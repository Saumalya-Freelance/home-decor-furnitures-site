import { useState } from "react";
import { motion } from "framer-motion";
import { lookbookImages } from "@/data/products";
import SectionReveal from "@/components/shared/SectionReveal";

const LookbookGallery = () => (
  <section id="lookbook" className="py-28 px-6 md:px-12">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 text-center">Inspiration</p>
        <h2 className="font-serif text-4xl md:text-5xl text-foreground text-center mb-14">The Lookbook</h2>
      </SectionReveal>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
        {lookbookImages.map((img, i) => (
          <LookbookCard key={i} img={img} index={i} />
        ))}
      </div>
    </div>
  </section>
);

const LookbookCard = ({ img, index }: { img: typeof lookbookImages[0]; index: number }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <SectionReveal delay={index * 0.05}>
      <div
        className="relative overflow-hidden rounded-sm break-inside-avoid cursor-pointer group"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <motion.img
          src={img.src}
          alt={img.alt}
          className="w-full object-cover"
          animate={{ scale: hovered ? 1.03 : 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />

        {/* Hotspot dots */}
        {img.hotspots.map((hs, j) => (
          <motion.div
            key={j}
            className="absolute"
            style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
          >
            <div className="relative">
              <div className="w-3 h-3 bg-white rounded-full shadow-lg animate-pulse" />
              <div className="absolute left-5 -top-3 bg-white text-foreground text-xs px-3 py-1.5 rounded shadow-lg whitespace-nowrap font-sans">
                {hs.product}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionReveal>
  );
};

export default LookbookGallery;
