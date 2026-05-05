import {IconCode} from "@tabler/icons-react";
export function Navbar() {


  return (
    <nav className="fixed top-0 w-full bg-slate-900/80 text-white backdrop-blur z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold flex items-center gap-4"><IconCode className="w-8 h-8 text-blue-500"/> Toon Bellens</h1>
        <div className="space-x-6 text-sm">
          <a href="#about">Over mij</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projecten</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}
