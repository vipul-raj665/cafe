import { useEffect, useState } from "react";
import { LoadingScreen } from "@/components/cafe/LoadingScreen";
import { Cursor } from "@/components/cafe/Cursor";
import { ScrollProgress } from "@/components/cafe/ScrollProgress";
import { Nav } from "@/components/cafe/Nav";
import { Hero } from "@/components/cafe/Hero";
import { Story } from "@/components/cafe/Story";
import { Menu } from "@/components/cafe/Menu";
import { Experience } from "@/components/cafe/Experience";
import { Specialties } from "@/components/cafe/Specialties";
import { Team } from "@/components/cafe/Team";
import { Reservation } from "@/components/cafe/Reservation";
import { Testimonials } from "@/components/cafe/Testimonials";
import { Events } from "@/components/cafe/Events";
import { Instagram } from "@/components/cafe/Instagram";
import { Contact } from "@/components/cafe/Contact";
import { Footer } from "@/components/cafe/Footer";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <main className="relative bg-background text-foreground grain overflow-x-hidden">
      <LoadingScreen />
      <Cursor />
      <ScrollProgress />
      <Nav theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <Hero />
      <Story />
      <Menu />
      <Experience />
      <Specialties />
      <Team />
      <Reservation />
      <Testimonials />
      <Events />
      <Instagram />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
