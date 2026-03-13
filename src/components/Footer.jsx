import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-slate-50 dark:bg-slate-950 py-8 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="md:flex md:items-center md:justify-between">
                    <div className="flex justify-center md:justify-start">
                        <a href="#home" className="text-lg font-bold font-sans tracking-tight text-slate-900 dark:text-slate-100">
                            Aditya <span className="text-indigo-600 dark:text-indigo-400">Setiawan</span>
                        </a>
                    </div>
                    <div className="mt-4 flex justify-center md:mt-0">
                        <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                            &copy; {new Date().getFullYear()} Aditya Setiawan. All rights reserved. (0.1.0)
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
