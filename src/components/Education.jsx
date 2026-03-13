import React from 'react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';

const Education = () => {
    const educationData = [
        {
            degree: "Higher Education",
            school: "Institut Widya Pratama",
            status: "Current",
            year: "Present",
            description: "Focusing on IoT Development maybe:')",
        },
        {
            degree: "High School",
            school: "SMAN 1 Wonotunggal",
            status: "Graduated",
            year: "Previous",
            description: "Developed early interest in sciences.",
        },
        {
            degree: "Junior High School",
            school: "SMPN 1 Wonotunggal",
            status: "Graduated",
            year: "Previous",
            description: "Built foundational academic skills.",
        },
        {
            degree: "Elementary School",
            school: "SD Wates 01",
            status: "Graduated",
            year: "Previous",
            description: "Started the educational journey.",
        }
    ];

    return (
        <section id="education" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                        Education Journey
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                        A chronological look at my academic roots and growth.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative border-l border-slate-200 dark:border-slate-800 ml-3 md:ml-6">
                        {educationData.map((item, index) => (
                            <div key={index} className="mb-10 ml-8 md:ml-12 group last:mb-0">
                                <span className="absolute flex items-center justify-center w-6 h-6 rounded-full -left-3 ring-8 ring-white dark:ring-slate-900 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 transform group-hover:scale-110 transition-transform duration-300">
                                    <GraduationCap className="w-3 h-3" />
                                </span>
                                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            {item.school}
                                            {item.status === 'Current' && (
                                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400">
                                                    Current
                                                </span>
                                            )}
                                        </h3>
                                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-2 md:mt-0">
                                            <Calendar className="w-4 h-4 mr-1" />
                                            {item.year}
                                        </div>
                                    </div>
                                    <div className="text-indigo-600 dark:text-indigo-400 font-medium mb-3">
                                        {item.degree}
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-300">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
