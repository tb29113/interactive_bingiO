import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { About } from "./features/about/About";
import { Contact } from "./features/contact/Contact";
import { Hero } from "./features/hero/Hero";
import { Projects } from "./features/projects/Projects";
import { Skills } from "./features/skills/Skills";

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
        <main className="grid grid-cols-2">
            <About />
            <Skills />
            <Projects />
            <Contact />
        </main>
      <Footer />
    </div>
  );
}