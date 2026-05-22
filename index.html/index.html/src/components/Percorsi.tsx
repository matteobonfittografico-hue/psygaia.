import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Mail, Instagram, X, Phone } from "lucide-react";
import { SiTiktok } from "react-icons/si";

type OutroCTA = {
  label: string;
  href: string;
  icon: React.ReactNode;
  primary?: boolean;
};

type PercorsoData = {
  id: string;
  title: string;
  text: string;
  intro: string;
  introCTA: string;
  questions: {
    q: string;
    hint?: string;
    options: string[];
  }[];
  outroMessage: string;
  outroCTAs: OutroCTA[];
};

const GMAIL = "https://mail.google.com/mail/?view=cm&to=gaiailicetopsicologa@gmail.com";
const INSTAGRAM = "https://instagram.com/psy.gaia";
const TIKTOK = "https://tiktok.com/@psy.gaia";

const defaultCTAs: OutroCTA[] = [
  { label: "Scrivimi una mail", href: GMAIL, icon: <Mail size={20} />, primary: true },
  { label: "Contattami su Instagram", href: INSTAGRAM, icon: <Instagram size={20} /> },
  { label: "Seguimi su TikTok", href: TIKTOK, icon: <SiTiktok size={20} /> },
];

const percorsiData: PercorsoData[] = [
  {
    id: "supporto",
    title: "Supporto psicologico",
    text: "Parliamo di quello che senti, di quello che ti blocca, di quello che vorresti cambiare. Ti aiuto a vedere le cose da altre prospettive e a trovare strategie per stare meglio nel qui e ora.",
    intro: "Non serve avere tutto chiaro.\nA volte basta sentire che qualcosa dentro chiede attenzione.",
    introCTA: "Iniziamo con calma",
    questions: [
      {
        q: "Come ti senti ultimamente?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Mi sento spesso stanc*",
          "Mi sento confus*",
          "Mi sento in ansia",
          "Mi sento blocc*",
          "Mi sento triste senza capire perché",
          "Mi sento bene, ma qualcosa non torna",
          "Fatico a descriverlo"
        ]
      },
      {
        q: "C'è qualcosa che senti di portarti dentro da troppo tempo?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Pensieri continui",
          "Paure difficili da gestire",
          "Relazioni complicate",
          "Stress quotidiano",
          "Mancanza di motivazione",
          "Solitudine",
          "Rabbia o irritabilità",
          "Non ne sono sicur*"
        ]
      },
      {
        q: "Quando hai iniziato a sentire il bisogno di fermarti ad ascoltarti?",
        options: [
          "Da poco",
          "Da qualche mese",
          "Da anni",
          "Dopo un evento preciso",
          "Non saprei"
        ]
      },
      {
        q: "Cosa speri di trovare in un percorso psicologico?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Più serenità",
          "Capire meglio me stess*",
          "Gestire ansia o stress",
          "Sentirmi ascoltat*",
          "Cambiare alcune dinamiche",
          "Ritrovare equilibrio",
          "Imparare a stare meglio"
        ]
      }
    ],
    outroMessage: "Quello che senti merita spazio e ascolto.",
    outroCTAs: [
      { label: "Scrivimi una mail", href: GMAIL, icon: <Mail size={20} />, primary: true },
      { label: "Contattami su Instagram", href: INSTAGRAM, icon: <Instagram size={20} /> },
      { label: "Prenota una chiamata conoscitiva", href: INSTAGRAM, icon: <Phone size={20} /> },
    ]
  },
  {
    id: "psicoeducazione",
    title: "Psicoeducazione e alfabetizzazione emotiva",
    text: "Ti insegno a riconoscere, nominare e gestire le emozioni. Ti spiego come funzioniamo e perché reagiamo in certi modi. Ti do strumenti concreti da usare nella vita di tutti i giorni.",
    intro: "Le emozioni parlano anche quando non sappiamo dar loro un nome.",
    introCTA: "Parliamone",
    questions: [
      {
        q: "Quanto ti è facile capire quello che provi?",
        options: [
          "Molto facile",
          "A volte sì, a volte no",
          "Mi confondo spesso",
          "Fatico quasi sempre",
          "Evito di pensarci"
        ]
      },
      {
        q: "Quale emozione senti più spesso ultimamente?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Ansia",
          "Tristezza",
          "Rabbia",
          "Frustrazione",
          "Vuoto",
          "Paura",
          "Sovraccarico",
          "Non saprei"
        ]
      },
      {
        q: "Come reagisci quando qualcosa ti ferisce?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Mi chiudo",
          "Esplodo",
          "Fingo che vada tutto bene",
          "Mi colpevolizzo",
          "Cerco di controllare tutto",
          "Mi allontano dagli altri"
        ]
      },
      {
        q: "Cosa vorresti imparare a fare meglio?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Gestire le emozioni",
          "Comunicare meglio",
          "Mettere confini",
          "Ridurre ansia e stress",
          "Comprendere le mie reazioni",
          "Sentirmi più stabile"
        ]
      }
    ],
    outroMessage: "Capire ciò che proviamo è già un modo per prenderci cura di noi.",
    outroCTAs: defaultCTAs
  },
  {
    id: "neuro",
    title: "Valutazione neuropsicologica evolutiva",
    text: "Attraverso test e osservazioni valuto lo sviluppo cognitivo, emotivo e relazionale dei bambini.",
    intro: "Ogni bambino cresce con tempi, bisogni e modi diversi.\nA volte capire meglio significa aiutare meglio.",
    introCTA: "Raccontami",
    questions: [
      {
        q: "Quanti anni ha il bambino/la bambina?",
        options: [
          "0–3 anni",
          "4–6 anni",
          "7–10 anni",
          "11–14 anni",
          "15+ anni"
        ]
      },
      {
        q: "Cosa ti preoccupa di più in questo momento?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Linguaggio",
          "Attenzione",
          "Apprendimento",
          "Emozioni",
          "Relazioni sociali",
          "Comportamento",
          "Gestione della rabbia",
          "Non riesco a capirlo"
        ]
      },
      {
        q: "Hai già parlato con qualcuno di queste difficoltà?",
        options: [
          "Sì",
          "No",
          "Solo con gli insegnanti",
          "Solo in famiglia",
          "Non ancora, ma vorrei"
        ]
      },
      {
        q: "Cosa speri di ottenere da questo percorso?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Comprendere meglio il bambino/la bambina",
          "Ricevere indicazioni pratiche",
          "Capire se serve supporto",
          "Sentirmi più tranquill*",
          "Aiutarl* nel modo giusto"
        ]
      }
    ],
    outroMessage: "Ogni bambino ha bisogno di sentirsi compreso prima ancora che corretto.",
    outroCTAs: [
      { label: "Richiedi informazioni", href: GMAIL, icon: <Mail size={20} />, primary: true },
      { label: "Scrivimi su Instagram", href: INSTAGRAM, icon: <Instagram size={20} /> },
      { label: "Prenota una consulenza", href: INSTAGRAM, icon: <Phone size={20} /> },
    ]
  },
  {
    id: "parent",
    title: "Parent training e supporto genitoriale",
    text: "Fare il genitore è il mestiere più difficile del mondo, e nessuno ti dà il manuale.",
    intro: "Essere genitori non significa avere tutte le risposte.",
    introCTA: "Inizia da qui",
    questions: [
      {
        q: "Qual è la situazione che senti più difficile?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Litigi continui",
          "Regole difficili da far rispettare",
          "Crisi emotive",
          "Comunicazione difficile",
          "Gestione della rabbia",
          "Momenti scolastici complicati",
          "Fatica quotidiana"
        ]
      },
      {
        q: "Come ti senti nel tuo ruolo genitoriale?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Stanc*",
          "Confus*",
          "In colpa",
          "Sotto pressione",
          "Sol*",
          "Preoccupat*",
          "Sto facendo del mio meglio"
        ]
      },
      {
        q: "Cosa vorresti migliorare nella relazione con tuo/a figli*?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Comunicazione",
          "Ascolto reciproco",
          "Serenità in casa",
          "Gestione dei conflitti",
          "Fiducia reciproca",
          "Comprensione emotiva"
        ]
      },
      {
        q: "Cosa ti farebbe sentire più supportat*?",
        hint: "Puoi scegliere più di una risposta.",
        options: [
          "Strumenti pratici",
          "Uno spazio di confronto",
          "Capire meglio alcuni comportamenti",
          "Sentirmi meno sol*",
          "Avere nuove strategie educative"
        ]
      }
    ],
    outroMessage: "Chiedere supporto non significa sbagliare. Significa prendersi cura della relazione.",
    outroCTAs: [
      { label: "Contattami", href: GMAIL, icon: <Mail size={20} />, primary: true },
      { label: "Scrivimi su Instagram", href: INSTAGRAM, icon: <Instagram size={20} /> },
      { label: "Prenota una chiamata conoscitiva", href: INSTAGRAM, icon: <Phone size={20} /> },
    ]
  }
];

function generateSummary(percorso: PercorsoData, answers: string[][]): string {
  const all = answers.flat();

  if (percorso.id === "supporto") {
    const hasAnsia = all.some(a => a.toLowerCase().includes("ansia") || a.toLowerCase().includes("paure"));
    const hasSolitudine = all.some(a => a.toLowerCase().includes("solit") || a.toLowerCase().includes("ascoltat"));
    const hasBlocco = all.some(a => a.toLowerCase().includes("blocc") || a.toLowerCase().includes("motivazione"));
    if (hasAnsia) return "Da quello che hai condiviso, sembra che tu stia attraversando un periodo in cui l'ansia e i pensieri ti pesano più del solito. Avere uno spazio in cui fermarsi può fare una grande differenza.";
    if (hasSolitudine) return "Quello che emerge suggerisce un bisogno reale di essere ascoltat*, davvero. Non devi affrontare tutto da sol*.";
    if (hasBlocco) return "Sembra che tu stia cercando un modo per sbloccarti e ritrovare energia e direzione. È un punto di partenza importante.";
    return "Da quello che emerge, stai cercando uno spazio per ritrovare chiarezza, serenità e un po' di respiro. Sei nel posto giusto.";
  }

  if (percorso.id === "psicoeducazione") {
    const hasDifficolta = all.some(a => ["confondo", "fatico", "evito"].some(k => a.toLowerCase().includes(k)));
    const hasRabbia = all.some(a => ["rabbia", "esplodo", "frustrazione"].some(k => a.toLowerCase().includes(k)));
    if (hasRabbia) return "Sembra che alcune emozioni — come la rabbia o la frustrazione — a volte ti sorprendano o ti sfuggano di mano. Imparare a riconoscerle è già il primo passo per gestirle.";
    if (hasDifficolta) return "Capire quello che proviamo non è sempre semplice. Quello che stai cercando sono strumenti concreti per conoscere meglio te stess* e le tue reazioni. È un percorso bellissimo.";
    return "Sembra che tu stia cercando nuovi strumenti per comprendere meglio quello che senti e affrontare alcune difficoltà con più serenità. È già un gesto di cura verso te stess*.";
  }

  if (percorso.id === "neuro") {
    const area = answers[1]?.[0] ?? "alcune aree";
    return `Da quello che descrivi, ci sono alcune domande aperte legate a ${area.toLowerCase()} che meritano attenzione. Una valutazione può darti chiarezza e strumenti per supportarl* nel modo più adatto a lui/lei.`;
  }

  if (percorso.id === "parent") {
    const hasSolo = all.some(a => ["sol*", "meno sol"].some(k => a.toLowerCase().includes(k.replace("*", ""))));
    const hasColpa = all.some(a => a.toLowerCase().includes("colpa"));
    if (hasColpa) return "Sentirti in colpa non significa che stai sbagliando. Significa che ci tieni. Lavorare su questo insieme può aiutarti a sentirti più leggero/a nel tuo ruolo.";
    if (hasSolo) return "La solitudine nel ruolo genitoriale è più comune di quanto si creda. Non devi avere tutte le risposte da sol*. Uno spazio di confronto può cambiare molte cose.";
    return "Chiedere aiuto nel ruolo genitoriale è un atto di coraggio e amore. Da quello che emerge, stai cercando più strumenti e più serenità nella relazione con tuo/a figli*. Possiamo costruirla insieme.";
  }

  return "Da quello che hai condiviso emerge qualcosa di prezioso. Meriti uno spazio di ascolto vero.";
}

export function Percorsi() {
  const [activeQuiz, setActiveQuiz] = useState<PercorsoData | null>(null);

  return (
    <section id="percorsi" className="py-32 bg-muted/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-5xl text-foreground mb-4">Il tuo percorso</h2>
          <p className="text-muted-foreground font-serif italic text-xl">Scegli la via più adatta a te in questo momento.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {percorsiData.map((percorso, i) => (
            <motion.div
              key={percorso.id}
              className="bg-card border border-border p-8 md:p-12 rounded-[2rem] flex flex-col justify-between transition-all duration-500 hover:shadow-xl hover:-translate-y-2 cursor-pointer group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => setActiveQuiz(percorso)}
              data-testid={`card-percorso-${percorso.id}`}
            >
              <div>
                <h3 className="font-serif text-3xl text-foreground mb-6 group-hover:text-primary transition-colors">{percorso.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">{percorso.text}</p>
              </div>
              <button className="self-start text-primary font-medium flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                Inizia il dialogo
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeQuiz && (
          <QuizModal quiz={activeQuiz} onClose={() => setActiveQuiz(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

type QuizStep = "intro" | number | "summary";

function QuizModal({ quiz, onClose }: { quiz: PercorsoData; onClose: () => void }) {
  const [step, setStep] = useState<QuizStep>("intro");
  const [answers, setAnswers] = useState<string[][]>(quiz.questions.map(() => []));

  const totalSteps = quiz.questions.length;
  const currentIndex = typeof step === "number" ? step : -1;
  const progress = step === "intro" ? 0 : step === "summary" ? 100 : ((currentIndex) / totalSteps) * 100;

  const toggleOption = (option: string) => {
    if (typeof step !== "number") return;
    setAnswers(prev => {
      const current = prev[step];
      const updated = current.includes(option)
        ? current.filter(o => o !== option)
        : [...current, option];
      const next = [...prev];
      next[step] = updated;
      return next;
    });
  };

  const handleNext = () => {
    if (step === "intro") { setStep(0); return; }
    if (typeof step === "number") {
      if (step < totalSteps - 1) setStep(step + 1);
      else setStep("summary");
    }
  };

  const handleBack = () => {
    if (step === "summary") { setStep(totalSteps - 1); return; }
    if (typeof step === "number" && step > 0) setStep(step - 1);
    else setStep("intro");
  };

  const canGoBack = step !== "intro";
  const canProceed = step === "intro" || step === "summary" || (typeof step === "number" && answers[step].length > 0);

  const summary = step === "summary" ? generateSummary(quiz, answers) : "";

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-background flex flex-col"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="h-1.5 w-full bg-muted">
        <motion.div
          className="h-full rounded-full"
          style={{ background: "hsl(340 30% 72%)" }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      </div>

      <button
        onClick={onClose}
        data-testid="quiz-close"
        className="absolute top-5 right-5 p-3 text-muted-foreground hover:text-foreground transition-colors z-10 rounded-full hover:bg-muted"
      >
        <X size={24} />
      </button>

      {canGoBack && (
        <button
          onClick={handleBack}
          data-testid="quiz-back"
          className="absolute top-5 left-5 p-3 text-muted-foreground hover:text-foreground flex items-center gap-2 z-10 rounded-full hover:bg-muted transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-medium hidden sm:inline text-sm">Indietro</span>
        </button>
      )}

      <div className="flex-1 overflow-y-auto flex items-center justify-center px-6 py-24">
        <AnimatePresence mode="wait">

          {step === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.6 }}
              className="max-w-xl w-full flex flex-col items-center text-center gap-10"
            >
              <div>
                <p className="font-serif text-muted-foreground text-sm uppercase tracking-widest mb-6">{quiz.title}</p>
                <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-snug whitespace-pre-line">
                  {quiz.intro}
                </h2>
              </div>
              <motion.button
                data-testid="quiz-start"
                onClick={handleNext}
                className="px-10 py-4 rounded-full bg-primary text-primary-foreground font-medium text-lg transition-all hover:opacity-90 shadow-sm"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {quiz.introCTA}
              </motion.button>
            </motion.div>
          )}

          {typeof step === "number" && (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.55 }}
              className="max-w-2xl w-full flex flex-col items-center gap-8"
            >
              <div className="text-center">
                <p className="text-xs text-muted-foreground font-medium tracking-widest uppercase mb-5">
                  {step + 1} di {totalSteps}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-foreground leading-snug mb-2">
                  {quiz.questions[step].q}
                </h3>
                {quiz.questions[step].hint && (
                  <p className="text-sm text-muted-foreground mt-2">{quiz.questions[step].hint}</p>
                )}
              </div>

              <div className="flex flex-wrap gap-3 justify-center w-full">
                {quiz.questions[step].options.map((option) => {
                  const selected = answers[step].includes(option);
                  return (
                    <motion.button
                      key={option}
                      data-testid={`quiz-option-${option.slice(0, 20).replace(/\s/g, "-").toLowerCase()}`}
                      onClick={() => toggleOption(option)}
                      className={`px-6 py-3.5 rounded-2xl border text-base font-medium transition-all duration-300 ${
                        selected
                          ? "bg-primary text-primary-foreground border-primary shadow-sm scale-[1.02]"
                          : "bg-card border-border text-foreground hover:bg-secondary hover:border-secondary"
                      }`}
                      whileTap={{ scale: 0.96 }}
                    >
                      {option}
                    </motion.button>
                  );
                })}
              </div>

              <motion.button
                data-testid="quiz-next"
                onClick={handleNext}
                disabled={!canProceed}
                className="mt-4 px-10 py-4 rounded-full bg-primary text-primary-foreground font-medium text-base transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90"
                whileHover={canProceed ? { scale: 1.03 } : {}}
                whileTap={canProceed ? { scale: 0.97 } : {}}
              >
                {step < totalSteps - 1 ? "Avanti" : "Concludi"}
              </motion.button>
            </motion.div>
          )}

          {step === "summary" && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8 }}
              className="max-w-xl w-full flex flex-col items-center text-center gap-8"
            >
              <div className="flex flex-col gap-5">
                <h3 className="font-serif text-4xl md:text-5xl text-foreground">
                  Grazie per esserti raccontat*.
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg font-serif italic">
                  {summary}
                </p>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {quiz.outroMessage}
                </p>
              </div>

              <div className="flex flex-col gap-3 w-full max-w-xs mt-4">
                {quiz.outroCTAs.map((cta) => (
                  <motion.a
                    key={cta.label}
                    href={cta.href}
                    target="_blank"
                    rel="noreferrer"
                    data-testid={`quiz-cta-${cta.label.slice(0, 15).replace(/\s/g, "-").toLowerCase()}`}
                    className={`flex items-center justify-center gap-3 w-full px-7 py-4 rounded-2xl text-base font-medium transition-all ${
                      cta.primary
                        ? "bg-primary text-primary-foreground hover:opacity-90 shadow-sm"
                        : "bg-card border border-border text-foreground hover:bg-secondary"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {cta.icon}
                    {cta.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </motion.div>
  );
}
