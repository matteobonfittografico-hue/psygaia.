import { motion } from "framer-motion";
import gaiaPhoto from "@assets/IMG_6952_1779478825540.jpg";

export function ChiSono() {
  return (
    <section id="chi-sono" className="py-28 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          className="flex flex-col md:flex-row items-center gap-14 md:gap-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <div className="relative w-56 h-56 md:w-72 md:h-72">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 blur-2xl scale-110" />
              <img
                src={gaiaPhoto}
                alt="Gaia — psicologa"
                data-testid="img-gaia-photo"
                className="relative w-full h-full object-cover rounded-full shadow-[0_8px_48px_0_hsl(340_30%_72%_/_0.18)]"
              />
            </div>
          </motion.div>

          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4">
              Chi sono
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 leading-tight">
              Ciao, sono Gaia.
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Sono una psicologa e mi occupo di benessere emotivo, psicoeducazione e supporto psicologico per bambini, adolescenti, adulti e famiglie.
              </p>
              <p>
                Credo nel valore della relazione terapeutica più che nella tecnica: per me, ogni persona porta con sé risorse uniche che aspettano solo di essere riconosciute.
              </p>
              <p className="font-serif italic text-foreground/70">
                Il mio lavoro è creare lo spazio giusto perché questo accada.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
