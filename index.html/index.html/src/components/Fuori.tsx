import { motion } from "framer-motion";

export function Fuori() {
  return (
    <section className="py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">Fuori dallo studio</h2>
          <p className="text-xl md:text-2xl text-muted-foreground font-serif italic leading-relaxed">
            Laboratori psico-educativi e progettazione di interventi sul territorio. Perché lavorare con le comunità significa seminare benessere.
          </p>
        </motion.div>
      </div>
      
      {/* Decorative blurred shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
}
