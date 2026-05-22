import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.png"
          alt="Abstract soft background"
          className="w-full h-full object-cover object-center opacity-40 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
      </div>

      <div className="container relative z-10 px-6 mx-auto flex flex-col items-center text-center max-w-3xl">
        <motion.h1
          className="font-serif text-6xl md:text-8xl font-light text-foreground mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          psy.gaia
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-muted-foreground font-serif italic mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
        >
          Senza fretta. Senza giudizio.
        </motion.p>

        <motion.div
          className="space-y-6 text-base md:text-lg text-foreground/80 font-sans leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
        >
          <p>
            Credo nella relazione prima che nella tecnica. Credo che ognuno abbia già
            dentro di sé le risorse per stare meglio. Il mio compito è aiutarti a
            trovarle.
          </p>
          <p>
            Questo è il mio spazio — ed è anche il tuo. Uno spazio pensato per
            accogliere chi ha bisogno di essere ascoltato davvero.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
        >
          <a
            href="#percorsi"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium transition-transform hover:scale-105 shadow-sm"
          >
            Inizia il tuo percorso
          </a>
          <a
            href="#approccio"
            className="px-8 py-4 bg-transparent text-foreground border border-border rounded-full font-medium transition-colors hover:bg-muted"
          >
            Scopri come posso aiutarti
          </a>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-secondary/30 blur-3xl"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-48 h-48 rounded-full bg-primary/20 blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
    </section>
  );
}
