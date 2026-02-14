import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const projects = [
    {
        title: "E-Commerce Cloud Engine",
        category: "Backend / Devops",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        desc: "A high-performance cloud engine handling 10k+ requests per second with Redis caching."
    },
    {
        title: "SaaS Management Panel",
        category: "Full Stack / UIUX",
        image: "https://images.unsplash.com/photo-1551288049-bbdac8a28a1e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        desc: "Complete enterprise dashboard with advanced analytics and team permission controls."
    },
    {
        title: "Video Automation Tool",
        category: "Video Arts / AI",
        image: "https://images.unsplash.com/photo-1492619334760-224bb9a3d42b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        desc: "AI-driven tool for automated post-production and motion graphics synthesis."
    },
    {
        title: "FinTech Mobile App",
        category: "App Development",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        desc: "Cross-platform mobile banking solution with secure bio-metric authentication."
    }
];

const Projects = () => {
    return (
        <Section id="portfolio" title="Featured Work" subtitle="Portfolio" className="bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative rounded-3xl overflow-hidden shadow-xl"
                    >
                        {/* Image Container */}
                        <div className="aspect-[16/10] overflow-hidden">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-12">
                            <div className="transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="text-primary font-black text-xs uppercase tracking-widest mb-2 block">{project.category}</span>
                                <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
                                <p className="text-slate-300 mb-8 max-w-md">{project.desc}</p>

                                <div className="flex gap-4">
                                    <button className="p-3 bg-primary text-secondary rounded-full hover:bg-white transition-colors">
                                        <FaExternalLinkAlt size={18} />
                                    </button>
                                    <button className="p-3 bg-white/10 text-white rounded-full hover:bg-white hover:text-secondary transition-colors backdrop-blur-md">
                                        <FaGithub size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Subtle Indicator */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary/30 rounded-full group-hover:bg-primary transition-colors"></div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-20 text-center">
                <a href="#" className="inline-block border-2 border-secondary text-secondary font-black px-10 py-4 rounded-full hover:bg-secondary hover:text-white transition-all uppercase tracking-widest text-xs">
                    View All Projects
                </a>
            </div>
        </Section>
    );
};

export default Projects;
