export function Footer() {
  return (
    <footer className="bg-muted py-12 border-t border-border">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <span className="font-serif text-2xl text-foreground block mb-2">psy.gaia</span>
          <span className="text-sm text-muted-foreground">© {new Date().getFullYear()} Tutti i diritti riservati.</span>
        </div>
        
        <p className="font-serif italic text-muted-foreground text-lg">
          Ogni percorso inizia da uno spazio sicuro.
        </p>

        <div className="flex gap-6">
          <a href="https://instagram.com/psy.gaia" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">Instagram</a>
          <a href="https://tiktok.com/@psy.gaia" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">TikTok</a>
          <a href="https://mail.google.com/mail/?view=cm&to=gaiailicetopsicologa@gmail.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">Email</a>
        </div>
      </div>
    </footer>
  );
}
