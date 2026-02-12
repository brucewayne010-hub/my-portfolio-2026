import React from "react";
import { motion } from "framer-motion";

const experiences = [
    {
        year: "2024",
        title: "Digital Content Creator",
        description: "Strategized and executed digital content campaigns to enhance brand visibility and audience engagement.",
    },
    {
        year: "2023",
        title: "Client Relations",
        description: "Managed client communications and expectations, developing strong interpersonal and problem-solving skills.",
    },
    {
        year: "2023",
        title: "Digital Operations",
        description: "Provided technical and operational support for small business digital transformation initiatives.",
    }
];

export const Experience = () => {
    return (
        <section id="experience" className="py-32 bg-dark-bg text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">EXPERIENCE</h2>
                    <div className="h-px w-full bg-white/10" />
                </motion.div>

                <div className="grid gap-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-white/5 pb-12 hover:border-white/20 transition-colors"
                        >
                            <span className="text-xl text-gray-500 font-display font-medium">{exp.year}</span>

                            <div className="md:w-1/3">
                                <h3 className="text-2xl font-bold group-hover:text-gray-300 transition-colors">{exp.title}</h3>
                            </div>

                            <div className="md:w-1/2">
                                <p className="text-gray-400 leading-relaxed text-lg">{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
