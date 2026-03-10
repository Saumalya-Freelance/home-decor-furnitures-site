import { useState } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import SectionReveal from "@/components/shared/SectionReveal";

const ProductCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", skipSnaps: false });

  return (
    <section id="collection" className="py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Curated Pieces</p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">The Collection</h2>
            </div>
            <div className="hidden md:flex gap-2">
              <button
                onClick={() => emblaApi?.scrollPrev()}
                className="w-12 h-12 border border-border rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={() => emblaApi?.scrollNext()}
                className="w-12 h-12 border border-border rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </SectionReveal>

        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ product }: { product: typeof products[0] }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="min-w-[300px] md:min-w-[380px] flex-shrink-0 group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden aspect-[3/4] mb-5 bg-secondary rounded-sm">
        <motion.img
          src={hovered ? product.imageAlt : product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 20 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-4 left-4 right-4"
        >
          <button className="w-full py-3 bg-primary text-primary-foreground text-xs tracking-widest uppercase hover:bg-accent transition-colors">
            Quick View
          </button>
        </motion.div>
      </div>
      <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">{product.category}</p>
      <h3 className="font-serif text-lg text-foreground">{product.name}</h3>
      <p className="text-sm text-muted-foreground mt-1">${product.price.toLocaleString()}</p>
    </motion.div>
  );
};

export default ProductCarousel;
