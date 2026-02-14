import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';

const experience = [
    {
        year: "2023 - Present",
        title: "Senior Full Stack Architect",
        company: "Global Tech Solutions",
        desc: "Leading architectural decisions for enterprise-scale React/Node.js applications. Specialized in high-performance cloud infrastructure and microservices."
    },
    {
        year: "2021 - 2023",
        title: "Lead Backend Developer",
        company: "Innovate Digital",
        desc: "Designed and implemented robust REST & GraphQL APIs. Managed SQL/NoSQL database migrations and extreme query optimizations."
    },
    {
        year: "2019 - 2021",
        title: "Full Stack Developer",
        company: "Creative Studio",
        desc: "Developed interactive web experiences and mobile apps. Collaborated closely with UI/UX designers to bring pixel-perfect designs to life."
    }
];

const education = [
    {
        year: "2015 - 2019",
        title: "B.Tech in Computer Science",
        institution: "Technical University",
        desc: "Specialized in Software Engineering and Distributed Systems. Graduated with First Class Honors."
    }
];

const Experience = () => {
    return (
        <Section id="experience" title="Career Journey" subtitle="Experience & Education" className="bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                {/* Employment History */}
                <div>
                    <h3 className="text-2xl font-bold text-secondary mb-12 flex items-center gap-4">
                        <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-secondary text-sm">01</span>
                        Work Experience
                    </h3>
                    <div className="space-y-12">
                        {experience.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-8 border-l-2 border-gray-100 hover:border-primary transition-colors"
                            >
                                <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full bg-white border-2 border-primary"></div>
                                <span className="text-primary font-black text-xs uppercase tracking-widest mb-2 block italic">{item.year}</span>
                                <h4 className="text-xl font-bold text-secondary mb-1">{item.title}</h4>
                                <p className="text-gray-400 font-bold text-sm mb-4 uppercase tracking-tighter">{item.company}</p>
                                <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Academic Background */}
                <div>
                    <h3 className="text-2xl font-bold text-secondary mb-12 flex items-center gap-4">
                        <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-secondary text-sm">02</span>
                        Education
                    </h3>
                    <div className="space-y-12">
                        {education.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-8 border-l-2 border-gray-100 hover:border-primary transition-colors"
                            >
                                <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full bg-white border-2 border-primary"></div>
                                <span className="text-primary font-black text-xs uppercase tracking-widest mb-2 block italic">{item.year}</span>
                                <h4 className="text-xl font-bold text-secondary mb-1">{item.title}</h4>
                                <p className="text-gray-400 font-bold text-sm mb-4 uppercase tracking-tighter">{item.institution}</p>
                                <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </Section>
    );
};

export default Experience;
