import { Section } from "../../components/ui/Section";
import { Card } from "../../components/ui/Card";
import { Image } from "../../components/ui/Image";
import { motion } from "framer-motion";
import type { Project } from "../../types";

const projects: (Project & {
    tech: string[];
    impact: string;
    link?: string;
})[] = [
    {
        title: "ETL Pipeline (Batch + Orchestration)",
        description:
            "End-to-end data pipeline voor het verwerken van ruwe datasets naar analytische tabellen.",
        tech: ["Python", "Airflow", "PostgreSQL", "Docker"],
        impact: "Verwerkingstijd -60% en volledig geautomatiseerde scheduling",
        link: "#",
    },
    {
        title: "Realtime Analytics Dashboard",
        description:
            "Dashboard voor monitoring van KPI’s met near real-time updates.",
        tech: ["React", "Node.js", "WebSockets", "Charting"],
        impact: "Inzichten in <2s latency voor 5k+ events/min",
        link: "#",
    },
    {
        title: "Data Quality Framework",
        description:
            "Framework voor validatie, schema checks en anomaly detection in pipelines.",
        tech: ["Python", "Great Expectations", "SQL"],
        impact: "Data fouten -40% vóór productie",
        link: "#",
    },
];

export function Projects() {
    return (
        <Section id="projects" className="col-span-2">
            <div className="mb-14">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                    Mijn Projecten
                </h2>
                <p className="text-gray-400 max-w-2xl">
                    Praktische toepassingen van data engineering en software development,
                    met focus op performance, schaalbaarheid en impact.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {projects.map((p, i) => (
                    <motion.div
                        key={p.title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <Card variant="light" className="h-full">
                            <div className="flex flex-col h-full">
                                <Image
                                    src={p.image}
                                    alt={p.title}
                                    className="w-full h-40 mb-5"
                                />
                                <h3 className="text-xl font-semibold mb-3 leading-snug">
                                    {p.title}
                                </h3>

                                <p className="text-gray-600 mb-5 leading-relaxed">
                                    {p.description}
                                </p>

                                <div className="mb-5 text-sm">
                                    <span className="text-blue-400 font-semibold">Impact</span>
                                    <p className="text-gray-500 mt-1">{p.impact}</p>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {p.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="text-xs font-bold bg-blue-300/50 px-2.5 py-1 rounded-md text-blue-700"
                                        >
                                          {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-auto">
                                    <a
                                        href={p.link}
                                        className="text-sm font-semibold text-blue-500 hover:text-blue-300 transition-colors"
                                    >
                                        Bekijk project →
                                    </a>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}