import React from "react";
import { motion } from "framer-motion";

export const About = () => {
    return (
        <section id="about" className="py-32 bg-dark-bg">
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <span className="block text-sm font-medium text-gray-500 mb-8 tracking-widest uppercase">About Me</span>

                    <h2 className="text-3xl md:text-5xl font-light leading-tight text-gray-300">
                        I am a <span className="text-white font-medium">Computer Engineering undergraduate</span> at the Institute of Advanced Research, Gandhinagar.
                    </h2>

                    <div className="mt-16 grid md:grid-cols-2 gap-12">
                        <div>
                            <p className="text-xl text-gray-400 leading-relaxed">
                                My focus lies in <span className="text-white">Artificial Intelligence</span> and <span className="text-white">Data Analytics</span>. I approach problems with a blend of analytical rigor and creative thinking, always striving to build solutions that are not just functional, but intuitive and refined.
                            </p>
                        </div>
                        <div>
                            <p className="text-xl text-gray-400 leading-relaxed">
                                I adapt rapidly to new technologies and workflows, ensuring that I can contribute effectively to any technical environment. My goal is to leverage data to drive intelligent decision-making.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
