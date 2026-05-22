import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ChiSono } from "@/components/ChiSono";
import { Approccio } from "@/components/Approccio";
import { Percorsi } from "@/components/Percorsi";
import { PerChi } from "@/components/PerChi";
import { Fuori } from "@/components/Fuori";
import { Conosciamoci } from "@/components/Conosciamoci";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background w-full overflow-x-hidden selection:bg-primary/30 selection:text-foreground">
      <Navbar />
      <Hero />
      <ChiSono />
      <Approccio />
      <Percorsi />
      <PerChi />
      <Fuori />
      <Conosciamoci />
      <Footer />
    </main>
  );
}
