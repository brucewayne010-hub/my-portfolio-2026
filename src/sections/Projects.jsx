import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Users } from "lucide-react";

const projectsData = [
    {
        id: 1,
        title: "I-Spy Email Leak Detector",
        description: "Advanced email security tool that helps detect and identify email leaks by creating duplicate emails with unique minor variations. Track which version gets leaked to identify the source.",
        tags: ["Security", "Privacy", "Email Protection"],
        liveUrl: "https://phutcop.github.io/i-spy/",
        collaboration: "Yashraj Dave"
    },
    {
        id: 2,
        title: "Pop Culture News Hub",
        description: "Real-time news aggregator delivering the latest updates on movies, actors, TV series, music, and entertainment. Stay connected with trending pop culture stories from trusted sources.",
        tags: ["News", "Entertainment", "Web App"],
        liveUrl: "https://fascinating-stroopwafel-be9a21.netlify.app/"
    }
];

export const Projects = () => {
    return (
        <section id="projects" className="py-32 bg-dark-bg text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
                >
                    <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter">
                        SELECTED <br className="hidden md:block" /> WORK
                    </h2>
                    <p className="text-gray-400 max-w-sm text-lg text-right md:text-left">
                        A collection of projects exploring security, entertainment, AI, and interface design.
                    </p>
                </motion.div>

                <div className="grid gap-20">
                    {projectsData.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative block"
                        >
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="block">
                                <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-white/5 mb-8 border border-white/10 group-hover:border-white/20 transition-colors">
                                    <div className="absolute inset-0 bg-gray-800/50 group-hover:bg-gray-800/30 transition-colors duration-500" />
                                    <div className="absolute inset-0 flex items-center justify-center text-white/20 font-display text-4xl font-bold uppercase tracking-widest group-hover:scale-105 transition-transform duration-700">
                                        Project Preview
                                    </div>
                                </div>

                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <h3 className="text-3xl font-display font-bold mb-2 group-hover:text-gray-300 transition-colors">
                                            {project.title}
                                        </h3>
                                        {project.collaboration && (
                                            <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                                                <Users size={16} />
                                                <span>Collaboration with {project.collaboration}</span>
                                            </div>
                                        )}
                                        <p className="text-gray-400 text-lg mb-4">{project.description}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map((tag, tagIndex) => (
                                                <span
                                                    key={tagIndex}
                                                    className="text-gray-500 text-sm"
                                                >
                                                    {tag}
                                                    {tagIndex < project.tags.length - 1 && " •"}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="p-4 rounded-full border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                                        <ArrowUpRight size={24} />
                                    </div>
                                </div>
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
