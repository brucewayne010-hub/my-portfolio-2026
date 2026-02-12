import React from "react";

export const Footer = () => {
    return (
        <footer className="py-12 bg-dark-bg text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-display font-bold tracking-tight mb-2">arav patel</h3>
                    <p className="text-sm text-gray-500">© {new Date().getFullYear()} All rights reserved.</p>
                </div>

                <div className="flex gap-8 text-sm text-gray-400">
                    <a href="mailto:email@example.com" className="hover:text-white transition-colors">Email</a>
                    <a href="https://linkedin.com" className="hover:text-white transition-colors">LinkedIn</a>
                    <a href="https://github.com" className="hover:text-white transition-colors">GitHub</a>
                </div>
            </div>
        </footer>
    );
};
