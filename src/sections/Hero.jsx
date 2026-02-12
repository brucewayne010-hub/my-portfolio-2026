import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export const Hero = () => {
    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark-bg selection:bg-white/20"
        >
            {/* Subtle Gradient Glows */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-white/5 rounded-full blur-[120px] pointer-events-none opacity-40" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/5 rounded-full blur-[100px] pointer-events-none opacity-30" />

            <div className="max-w-7xl mx-auto px-6 z-10 w-full">
                <div className="flex flex-col items-start max-w-4xl">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="text-gray-400 font-medium tracking-wide mb-6 text-lg"
                    >
                        Portfolio 2026
                    </motion.p>

                    <div className="overflow-hidden mb-8">
                        <motion.h1
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                            className="text-7xl md:text-9xl font-display font-bold text-white tracking-tighter leading-[0.9]"
                        >
                            ARAV PATEL
                        </motion.h1>
                    </div>

                    <div className="overflow-hidden mb-12">
                        <motion.p
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                            className="text-2xl md:text-3xl text-gray-400 font-light max-w-2xl leading-relaxed"
                        >
                            Crafting digital experiences with precision, logic, and creative intelligence.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="flex flex-wrap gap-6"
                    >
                        <a
                            href="#projects"
                            className="group relative px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105"
                        >
                            <span className="relative z-10">View Work</span>
                            <div className="absolute inset-0 bg-gray-200 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-4 border border-white/20 text-white rounded-full hover:bg-white/5 transition-all hover:border-white/40"
                        >
                            Contact Me
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-6 md:left-12 flex items-center gap-4"
            >
                <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
                <div className="w-12 h-[1px] bg-gray-700" />
            </motion.div>
        </section>
    );
};
