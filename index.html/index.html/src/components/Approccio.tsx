import { motion } from "framer-motion";
import { Heart, Sparkles, MessageCircle } from "lucide-react";

export function Approccio() {
  const cards = [
    {
      icon: <Heart size={32} strokeWidth={1} />,
      title: "Accoglienza Radicale",
      text: "Nessun problema è troppo piccolo. Nessuna emozione è sbagliata. Qui c'è spazio per tutto ciò che porti con te.",
    },
    {
      icon: <MessageCircle size={32} strokeWidth={1} />,
      title: "Dialogo Aperto",
      text: "Non sono l'esperta che ti dice cosa fare, ma una compagna di viaggio che ti aiuta a fare chiarezza nel tuo mondo interno.",
    },
    {
      icon: <Sparkles size={32} strokeWidth={1} />,
      title: "Tempo per Te",
      text: "Rallentiamo. Usciamo dalla logica della produttività e dell'urgenza per ritrovare il tuo ritmo naturale.",
    },
  ];

  return (
    <section id="approccio" className="py-32 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Un luogo sicuro dove poter essere sé stessi.
          </h2>
          <p className="text-xl text-muted-foreground font-serif italic">
            E se non puoi venire in persona, lavoro anche online.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className="bg-card border border-card-border p-8 rounded-[2rem] flex flex-col items-center text-center transition-all duration-500 hover:shadow-lg hover:-translate-y-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <div className="w-16 h-16 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-4">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
