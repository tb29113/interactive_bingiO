import { Button } from "../../components/ui/Button";
import { motion } from "framer-motion";
import { Database, Cloud, BarChart3 } from "lucide-react";
import {IconBrandGithub, IconDownload} from "@tabler/icons-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24 bg-slate-950 relative overflow-hidden">
      {/* layered background (subtle, premium look) */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-purple-600/20 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.15),transparent)]" />

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-blue-400 mb-3 tracking-widest text-xs uppercase">
            Hallo, ik ben
          </p>

          <h1 className="text-5xl text-white md:text-7xl font-extrabold mb-6 leading-[1.05] tracking-tight">
            Toon Bellens
          </h1>

          <p className="text-xl md:text-2xl text-blue-400 mb-6 font-medium">
            Software Developer & Data Engineer
          </p> 

          <p className="text-gray-400 mb-10 max-w-lg leading-relaxed text-lg">
           Enthousiaste en leergierige student Toegepaste Informatica met een passie voor data, backend development en het bouwen van slimme, schaalbare oplossingen.
          </p>

          <div className="flex gap-4">
            <Button className="flex items-center gap-2 font-bold" to> <IconDownload/> <span>Download CV</span></Button>
            <Button variant="outline" className="flex items-center gap-2 text-white font-bold"><IconBrandGithub/><span>GitHub</span></Button>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="relative hidden md:flex justify-center items-center"
        >
          {/* dotted lights */}

          {/* database */}
          <div className="absolute top-10 -right-34 -z-10">
            <svg width="300" height="3" viewBox="0 0 150 3" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line y1="1.5" x2="300" y2="1.5" stroke="#4d9bf6" stroke-width="3" stroke-dasharray="6 6"/>
            </svg>
          </div>
          <div className="absolute -top-27 -right-34 -z-10">
              <svg width="3" height="150" viewBox="0 0 3 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="1.5" y1="150" x2="1.49999" y2="6.55671e-08" stroke="#4d9bf6" stroke-width="3" stroke-dasharray="6 6"/>
              </svg>
          </div>

          {/* cloud */}
          <div className="absolute top-32 -left-26 -z-10">
            <svg width="250" height="3" viewBox="0 0 150 3" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line y1="1.5" x2="300" y2="1.5" stroke="#4d9bf6" stroke-width="3" stroke-dasharray="6 6"/>
            </svg>
          </div>
          <div className="absolute bottom-1 -left-14 -z-10">
              <svg width="3" height="250" viewBox="0 0 3 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="1.5" y1="250" x2="1.49999" y2="6.55671e-08" stroke="#4d9bf6" stroke-width="3" stroke-dasharray="6 6"/>
              </svg>
          </div>

          {/* Graphs */}
          <div className="absolute bottom-28 -right-34 -z-10">
            <svg width="300" height="3" viewBox="0 0 150 3" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line y1="1.5" x2="300" y2="1.5" stroke="#4d9bf6" stroke-width="3" stroke-dasharray="6 6"/>
            </svg>
          </div>
          <div className="absolute bottom-3 -right-34 -z-10">
              <svg width="3" height="100" viewBox="0 0 3 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="1.5" y1="100" x2="1.49999" y2="6.55671e-08" stroke="#4d9bf6" stroke-width="3" stroke-dasharray="6 6"/>
              </svg>
          </div>


          {/* floating tech icons */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -top-48 -right-48 bg-slate-900/80 backdrop-blur border-2 border-slate-700 p-6 rounded-xl shadow-xl"
          >
            <Database className="text-blue-400 w-16 h-16"/>
          </motion.div>
                    
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute -bottom-24 -left-28 bg-slate-900/80 backdrop-blur border-2 border-slate-700 p-6 rounded-xl shadow-xl"
          >
            <Cloud className="text-purple-400 w-16 h-16" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3.5 }}
            className="absolute -bottom-24 -right-48 bg-slate-900/80 backdrop-blur border-2 border-slate-700 p-6 rounded-xl shadow-xl"
          >
            <BarChart3 className="text-green-400 w-16 h-16" />
          </motion.div>

          {/* code card */}
          <div className="bg-slate-900/90 backdrop-blur border-2 border-slate-800 rounded-2xl shadow-2xl p-6 font-mono text-sm text-gray-300 w-full max-w-md hover:scale-[1.03] transition-all duration-300">
            <div className="flex gap-2 mb-4">
              <span className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="w-3 h-3 bg-yellow-500 rounded-full" />
              <span className="w-3 h-3 bg-green-500 rounded-full" />
            </div>

            <pre className="whitespace-pre-wrap leading-relaxed text-gray-400">
{`class DataEngineer:
    def build_pipeline(self, data):
        clean = transform(data)
        store(clean)
        return "ready"

    def mindset(self):
        return ["learn", "build", "optimize"]

engineer = DataEngineer()
print(engineer.build_pipeline(data))`}
            </pre>
          </div>
        </motion.div>
      </div>

    </section>
  );
}