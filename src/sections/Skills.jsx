import React from "react";
import { motion } from "framer-motion";

const skills = [
    "Data Visualization",
    "Artificial Intelligence",
    "Python & SQL",
    "Prompt Engineering",
    "React & Tailwind",
    "Business Analysis"
];

const tools = [
    "Power BI",
    "Tableau",
    "Google Sheets",
    "Excel",
    "VS Code",
    "Figma"
];

export const Skills = () => {
    return (
        <section id="skills" className="py-32 bg-dark-bg text-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-display font-bold mb-12">COMPETENCIES</h2>
                        <div className="flex flex-wrap gap-4">
                            {skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-6 py-3 rounded-full border border-white/10 text-lg hover:bg-white hover:text-black transition-all duration-300 cursor-default"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-display font-bold mb-12">TOOLKIT</h2>
                        <div className="flex flex-wrap gap-4">
                            {tools.map((tool, index) => (
                                <span
                                    key={index}
                                    className="px-6 py-3 rounded-full border border-white/10 text-lg text-gray-400 hover:text-white hover:border-white/40 transition-all duration-300 cursor-default"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
