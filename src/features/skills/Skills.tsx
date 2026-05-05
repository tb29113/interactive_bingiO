import {Section} from "../../components/ui/Section";
import {
    IconBrandAngular,
    IconBrandJavascript,
    IconBrandPhp,
    IconBrandReact,
    IconCode,
    IconDatabase
} from "@tabler/icons-react";
import {motion} from "framer-motion";

export function Skills() {
    const programming = [
        {
            title: "JavaScript",
            "icon": <IconBrandJavascript className="w-24 h-24 text-yellow-400"/>
        },
        {
            title: "PHP",
            icon: <IconBrandPhp className="w-24 h-24 text-blue-800"/>
        },
        {
            title: "Python",
            "icon": <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"/>
        },
        {
            title: "SQL",
            "icon": <IconDatabase className="w-24 h-24 text-blue-500"/>
        },
        {
            title: ".Net",
            icon: <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg"/>
        },
        {
            title: "C#",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg"/>

        },
        {
            title: "Java",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"/>

        }
    ];

    const tools = [
        {
            "title": "React",
            "icon": <IconBrandReact className="w-24 h-24 text-teal-500"/>
        },
        {
            "title": "Angular",
            "icon": <IconBrandAngular className="w-24 h-24 text-red-600"/>
        },
        {
            "title": "pandas",
            "icon": <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg"/>

        },
        {
            "title": "NumPy",
            "icon": <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg"/>

        },
        {
            "title": "AWS",
            "icon": <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg"/>
        },
        {
            "title": "Docker",
            "icon": <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg"/>
        },
        {
            "title": "Unreal Engine",
            "icon": <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unrealengine/unrealengine-original.svg"/>
        }
    ];

    const strengths= [
        {
            "title": "Probleemoplossend"
        },
        {
            "title": "Analytisch denken"
        },
        {
            "title": "Teamplayer"
        },
        {
            "title": "Leergierig"
        },
        {
            "title": "Gestructureerd"
        },
        {
            "title": "Resultaatgericht"
        },
        {
            "title": "Creatief"
        }
    ]

    return (
        <Section id="skills" className="flex flex-col gap-2 col-span-2 lg:col-span-1">
            <h2 className="text-3xl font-bold flex items-center gap-2 mb-8"><IconCode
                className="w-12 h-12 text-blue-500"/> VAARDIGHEDEN</h2>

            <h3 className="text-xl font-bold mb-4">Programmeertalen</h3>
            <article className="flex gap-4">
                {programming?.map((p, i) => (
                    <motion.div
                        key={p?.title}
                        initial={{opacity: 0, y: 40}}
                        whileInView={{opacity: 1, y: 0}}
                        viewport={{once: true}}
                        transition={{duration: 0.5, delay: i * 0.1}}
                        className="flex flex-col text-center">
                        <div className="mx-auto w-24 h-24">
                            {p?.icon}
                        </div>
                        <p className="text-gray-700 font-semibold">{p?.title}</p>
                    </motion.div>
                ))}
            </article>


            <article className="mb-4">
                <h3 className="text-xl font-bold mb-4">Programmeertalen</h3>
                <div className="flex gap-4">
                    {tools?.map((t, i) => (
                        <motion.div
                            key={t?.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="flex flex-col text-center">
                            <div className="mx-auto w-24 h-24">
                                {t?.icon}
                            </div>
                            <p className="text-gray-700 font-semibold">{t?.title}</p>
                        </motion.div>
                    ))}
                </div>
            </article>

            <article className="mb-4">
                <h3 className="text-xl font-bold mb-4">Sterke punten</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                    {strengths.map((s, i) => (
                        <motion.div
                            key={s.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="font-bold bg-blue-300/50 px-2.5 py-1 rounded-md text-blue-700"
                        >
                          {s.title}
                        </motion.div>
                    ))}
                </div>
            </article>

        </Section>
    );
}
