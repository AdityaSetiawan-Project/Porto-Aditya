import React from 'react';
import { ArrowRight, Github, Instagram, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Small badge */}
                    <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-900/30 ring-1 ring-inset ring-indigo-600/20 mb-8 animate-fade-in-up">
                        Available for new opportunities
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                        Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">Aditya Setiawan</span>
                    </h1>

                    <p className="mt-4 text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
                        Unemployed man from Batang, Central Java, currently studying at Institut Widya Pratama.
                    </p>

                    <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm md:text-base font-medium text-slate-500 dark:text-slate-400">
                        <span className="px-4 py-2 rounded-md bg-slate-100 dark:bg-slate-800">IoT Developer</span>
                        <span className="px-4 py-2 rounded-md bg-slate-100 dark:bg-slate-800">Data Mining Enthusiast</span>
                        <span className="px-4 py-2 rounded-md bg-slate-100 dark:bg-slate-800">Multimedia Specialist</span>
                    </div>

                    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a
                            href="#projects"
                            className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-full text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm hover:shadow-indigo-500/30 transition-all duration-300 w-full sm:w-auto group"
                        >
                            View My Work
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center px-8 py-3.5 border border-slate-300 dark:border-slate-700 text-base font-medium rounded-full text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors w-full sm:w-auto"
                        >
                            Contact Me
                        </a>
                    </div>

                    {/* Social Links */}
                    <div className="mt-12 flex justify-center space-x-6">
                        <a href="https://github.com/AdityaSetiawan-Project" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                            <span className="sr-only">GitHub</span>
                            <Github className="h-6 w-6" />
                        </a>
                        <a href="https://www.instagram.com/_adityasetiawan_/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors">
                            <span className="sr-only">Instagram</span>
                            <Instagram className="h-6 w-6" />
                        </a>
                        <a href="mailto:Adityasetiawan1005@gmail.com" className="text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                            <span className="sr-only">Email</span>
                            <Mail className="h-6 w-6" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        </section>
    );
};

export default Hero;
