import { motion } from "framer-motion";
import { Compass, Heart, Leaf, Users } from "lucide-react";

export function PerChi() {
  const cards = [
    {
      title: "Adolescenti",
      subtitle: "che stanno cercando la loro strada",
      Icon: Compass,
      color: "text-primary"
    },
    {
      title: "Bambini",
      subtitle: "che hanno bisogno di capire cosa sentono",
      Icon: Heart,
      color: "text-primary"
    },
    {
      title: "Adulti",
      subtitle: "che cercano un nuovo equilibrio",
      Icon: Leaf,
      color: "text-primary"
    },
    {
      title: "Famiglie",
      subtitle: "che vogliono comunicare meglio",
      Icon: Users,
      color: "text-primary"
    }
  ];

  return (
    <section id="per-chi" className="py-32 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-foreground text-center">
            Perché crescere non ha età.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              data-testid={`perchi-card-${card.title.toLowerCase()}`}
              className="group rounded-3xl bg-card border border-border/50 p-10 flex flex-col items-center text-center gap-6 hover:shadow-[0_8px_40px_0_hsl(340_30%_72%_/_0.13)] transition-all duration-500 hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-secondary transition-colors duration-300">
                <card.Icon
                  size={26}
                  strokeWidth={1.4}
                  className="text-foreground/60 group-hover:text-foreground/80 transition-colors duration-300"
                />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-foreground mb-2">{card.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{card.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
