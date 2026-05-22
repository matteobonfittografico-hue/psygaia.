import { motion } from "framer-motion";
import { Mail, Instagram } from "lucide-react";
import { SiTiktok } from "react-icons/si";

export function Conosciamoci() {
  return (
    <section id="conosciamoci" className="py-32 bg-background">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-8">Conosciamoci</h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12">
            Scrivimi in DM per una chiamata conoscitiva gratuita. Parlo chiaro, senza paroloni. Continuo a formarmi ogni giorno e so cosa significa aver bisogno di qualcuno che ti ascolti davvero.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://instagram.com/psy.gaia" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-card border border-border text-foreground font-medium transition-all hover:bg-secondary hover:shadow-sm w-full sm:w-auto justify-center"
            >
              <Instagram size={20} />
              Instagram
            </a>
            <a 
              href="https://tiktok.com/@psy.gaia" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-card border border-border text-foreground font-medium transition-all hover:bg-secondary hover:shadow-sm w-full sm:w-auto justify-center"
            >
              <SiTiktok size={20} />
              TikTok
            </a>
            <a 
              href="https://mail.google.com/mail/?view=cm&to=gaiailicetopsicologa@gmail.com" target="_blank" rel="noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium transition-transform hover:scale-105 shadow-sm w-full sm:w-auto justify-center"
            >
              <Mail size={20} />
              Email
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
