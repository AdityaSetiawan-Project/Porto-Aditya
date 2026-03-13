import React from 'react';
import { Mail, MessageSquare, Github, Instagram, ArrowRight } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 dark:bg-slate-800/20 skew-x-12 translate-x-1/2 -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-indigo-600 dark:bg-indigo-900/40 rounded-3xl overflow-hidden shadow-xl border border-indigo-500/20">
                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        {/* CTA Section */}
                        <div className="p-10 md:p-16 flex flex-col justify-center">
                            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
                                Let's Build Something Brilliant Together.
                            </h2>
                            <p className="text-indigo-100/80 text-lg mb-10 max-w-md leading-relaxed">
                                Whether you have an IoT project in mind, need data analysis, or looking for creative multimedia solutions, let's talk.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="https://wa.me/+6281548286724"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-full text-indigo-600 bg-emerald-400 hover:bg-emerald-300 shadow-md hover:shadow-emerald-500/40 transition-all duration-300 group"
                                >
                                    <MessageSquare className="w-5 h-5 mr-2" />
                                    Chat on WhatsApp
                                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </div>

                        {/* Links Section */}
                        <div className="bg-slate-900 dark:bg-slate-950 p-10 md:p-16 flex flex-col justify-center text-white relative h-full">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent"></div>

                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold mb-8">Connect with me</h3>

                                <div className="space-y-6">
                                    <a href="mailto:Adityasetiawan1005@gmail.com" className="flex items-center group">
                                        <div className="w-12 h-12 bg-slate-800 group-hover:bg-indigo-600 rounded-full flex items-center justify-center transition-colors duration-300">
                                            <Mail className="w-5 h-5 text-slate-300 group-hover:text-white" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm text-slate-400 font-medium">Email</p>
                                            <p className="text-lg font-medium group-hover:text-indigo-400 transition-colors text-slate-200">adityasetiawan1005@gmail.com</p>
                                        </div>
                                    </a>

                                    <a href="https://github.com/AdityaSetiawan-Project" target="_blank" rel="noopener noreferrer" className="flex items-center group">
                                        <div className="w-12 h-12 bg-slate-800 group-hover:bg-slate-700 rounded-full flex items-center justify-center transition-colors duration-300">
                                            <Github className="w-5 h-5 text-slate-300 group-hover:text-white" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm text-slate-400 font-medium">GitHub</p>
                                            <p className="text-lg font-medium group-hover:text-slate-200 transition-colors text-slate-200">Explore my repositories</p>
                                        </div>
                                    </a>

                                    <a href="https://www.instagram.com/_adityasetiawan_/" target="_blank" rel="noopener noreferrer" className="flex items-center group">
                                        <div className="w-12 h-12 bg-slate-800 group-hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors duration-300">
                                            <Instagram className="w-5 h-5 text-slate-300 group-hover:text-white" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm text-slate-400 font-medium">Instagram</p>
                                            <p className="text-lg font-medium group-hover:text-pink-400 transition-colors text-slate-200">Follow my creative journey</p>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
