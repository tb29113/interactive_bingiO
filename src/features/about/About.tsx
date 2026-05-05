import {Section} from "../../components/ui/Section";
import {IconUser, IconMapPin, IconBrandLinkedin} from "@tabler/icons-react";
import {Card} from "../../components/ui/Card.tsx";
import {GraduationCap} from "lucide-react";
import {motion} from "framer-motion";

export function About() {


    const aboutme = [
        {
            title: "Opleiding",
            info: "Toegepaste Informatica",
            extrInfo: "2021 - 2025",
            icon: <GraduationCap className="h-12 w-12"/>
        },
        {
            title: "Locatie",
            info: "Olen, België",
            icon: <IconMapPin className="h-12 w-12"/>
        },
        {
            title: "linkedIn",
            info: <a href="https://www.linkedin.com/in/toon-bellens-ab279534a/">Toon Bellens</a>,
            icon: <IconBrandLinkedin className="h-12 w-12"/>
        }
    ]


    return (
        <Section id="about" className="col-span-2 lg:col-span-1">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2"><IconUser
                className="w-12 h-12 text-blue-500"/> <span>OVER MIJ</span></h2>
            <p className="text-gray-600">
                Ik ben een student Toegepaste Informatica en zit in de afrondende fase van mijn opleiding. Mijn
                interesses liggen bij development, data engineering en het creëren van efficiënte oplossingen die waarde
                toevoegen.
            </p>
            <p className="text-gray-600">
                Ik hou van uitdagingen, denk graarg in oplossingen en blijf me continue ontwikkelen in nieuwe
                technologieën.
            </p>

            <div
                className="flex flex-col gap-2 w-full border border-gray-200 rounded-2xl divide-y divide-gray-200 mt-4">
                {aboutme.map((a, i) =>
                    <motion.div
                        key={a.title}
                        initial={{opacity: 0, y: 40}}
                        whileInView={{opacity: 1, y: 0}}
                        viewport={{once: true}}
                        transition={{duration: 0.5, delay: i * 0.1}}
                    >
                        <Card className="flex items-center justify-between">
                            <div className="flex items-center gap-8">
                                <div className="text-blue-500">
                                    {a.icon}
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="text-xl font-bold">{a.title}</h3>
                                    <p className="text-gray-600 font-semibold">{a.info}</p>
                                </div>
                            </div>
                            <p className="text-lg font-semibold text-gray-600">{a.extrInfo}</p>
                        </Card>
                    </motion.div>
                )}
            </div>
        </Section>
    );
}
