import React from 'react';
import { Cpu, Database, Video, ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const skills = [
        { name: 'Python', category: 'Language' },
        { name: 'Tailwind CSS', category: 'Frontend' },
        { name: 'React', category: 'Frontend' },
        { name: 'IoT (ESP32/Arduino)', category: 'Hardware' },
        { name: 'Deep Learning', category: 'AI/ML' },
        { name: 'Multimedia Production', category: 'Creative' },
    ];

    const projects = [
        {
            title: 'Automatic Fish Feeder System',
            description: 'An IoT-based solution utilizing ESP32 to automate and schedule fish feeding, ensuring optimal nutrition and reducing manual labor.',
            icon: <Cpu className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
            tags: ['IoT', 'ESP32', 'C++'],
            gradient: 'from-blue-500/10 to-indigo-500/10',
        },
        {
            title: 'Data Forecasting & Analysis',
            description: 'Applied Long Short-Term Memory (LSTM) and Artificial Neural Networks (ANN) to analyze complex datasets and forecast future trends accurately.',
            icon: <Database className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
            tags: ['Python', 'LSTM', 'Deep Learning'],
            gradient: 'from-emerald-500/10 to-teal-500/10',
        },
        {
            title: 'Spark Event Organizer',
            description: 'Managed branding, digital content creation, and multimedia production to elevate the visual identity and engagement for Spark Event Organizer.',
            icon: <Video className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
            tags: ['Branding', 'Multimedia', 'Design'],
            gradient: 'from-purple-500/10 to-pink-500/10',
        }
    ];

    return (
        <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Skills Section */}
                <div className="mb-20">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                            Technical Expertise
                        </h2>
                        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                            The tools and technologies I use to bring ideas to life.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                        {skills.map((skill, index) => (
                            <span
                                key={index}
                                className="px-5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-slate-700 dark:text-slate-300 font-medium shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 flex items-center gap-2 group cursor-default"
                            >
                                <span className="w-2 h-2 rounded-full bg-indigo-500 group-hover:animate-ping"></span>
                                {skill.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Projects Section */}
                <div>
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                            Featured Projects
                        </h2>
                        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                            Highlighting some of my best work across IoT, Data Science, and Multimedia.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group flex flex-col h-full"
                            >
                                <div className={`h-32 bg-gradient-to-br ${project.gradient} p-6 flex items-end justify-between relative overflow-hidden`}>
                                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 dark:bg-white/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                                    <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm z-10">
                                        {project.icon}
                                    </div>
                                </div>

                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400 mb-6 flex-1 leading-relaxed">
                                        {project.description}
                                    </p>

                                    <div className="mt-auto">
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.tags.map((tag, tIndex) => (
                                                <span key={tIndex} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-md">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                                            <a href="#" className="flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors">
                                                <Github className="w-4 h-4 mr-1.5" /> Code
                                            </a>
                                            <a href="#" className="flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                                                <ExternalLink className="w-4 h-4 mr-1.5" /> Demo
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Projects;
