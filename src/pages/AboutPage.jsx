import React from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';
import Experience from '../components/Experience';
import { FaReact, FaNodeJs, FaAws, FaDocker, FaGitAlt } from 'react-icons/fa';
import { SiTailwindcss, SiGraphql, SiTypescript, SiNextdotjs, SiMongodb, SiPostgresql, SiRedis } from 'react-icons/si';

const techStack = [
    { icon: <FaReact />, name: "React" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <SiGraphql />, name: "GraphQL" },
    { icon: <SiTailwindcss />, name: "Tailwind" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiRedis />, name: "Redis" },
    { icon: <FaAws />, name: "AWS" },
    { icon: <FaDocker />, name: "Docker" },
    { icon: <FaGitAlt />, name: "Git" },
];

const AboutPage = () => {
    return (
        <div className="bg-white min-h-screen pt-24 pb-20">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/5] group">
                            <img
                                // Placeholder for user image. Suggestion: Use a professional headshot here.
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                alt="Vaibhav Devaliya"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>

                            {/* Floating Stats */}
                            <div className="absolute bottom-8 left-8 right-8 flex justify-between text-white">
                                <div>
                                    <span className="block text-4xl font-black font-serif">5+</span>
                                    <span className="text-sm font-bold uppercase tracking-widest text-secondary">Years Exp.</span>
                                </div>
                                <div>
                                    <span className="block text-4xl font-black font-serif">50+</span>
                                    <span className="text-sm font-bold uppercase tracking-widest text-secondary">Projects</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full lg:w-1/2"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-secondary font-bold text-xs uppercase tracking-widest mb-6">
                            About Me
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif text-primary font-bold mb-8 leading-tight">
                            More than just <br />
                            <span className="text-secondary italic">code.</span>
                        </h1>
                        <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-light">
                            <p>
                                I am <strong className="text-primary font-bold">Vaibhav Devaliya</strong>, a Full Stack Architect obsessed with performance and scalability. My journey started with a curiosity for how things work under the hood, traversing through layers of abstraction to master the full web stack.
                            </p>
                            <p>
                                I don't just write code; I engineer solutions. Whether it's optimizing database queries for millisecond latency or crafting pixel-perfect UIs that delight users, I bring a holistic approach to every project.
                            </p>
                            <p>
                                When I'm not architecting cloud infrastructure, you can find me exploring new technologies, contributing to open source, or sipping a perfect cup of coffee while solving complex algorithmic challenges.
                            </p>
                        </div>

                        {/* Signature / CTA */}
                        <div className="mt-12 flex items-center gap-8">
                            {/* Placeholder Signature - Can be replaced with an image */}
                            <div className="font-serif text-3xl text-secondary italic">Vaibhav D.</div>

                            <a href="/contact" className="px-8 py-3 bg-primary text-white rounded-full font-bold uppercase tracking-wider hover:bg-secondary hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                                Let's Talk
                            </a>
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Tech Stack Section (Re-integrated) */}
            <Section id="tech-stack" className="bg-slate-50 py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Technical Arsenal</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto">The tools and technologies I use to build world-class applications.</p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8">
                        {techStack.map((tech, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="flex flex-col items-center gap-4 group p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className="text-4xl text-primary/40 group-hover:text-secondary transition-colors duration-300">
                                    {tech.icon}
                                </div>
                                <span className="text-sm font-bold text-primary/70 group-hover:text-primary transition-colors">{tech.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Existing Experience Layout */}
            <Experience />
        </div>
    );
};

export default AboutPage;
