import React from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';
import Experience from '../components/Experience';
import { FaSearch, FaProjectDiagram, FaCode, FaCheckCircle, FaUserTie, FaUsers } from 'react-icons/fa';

const AboutPage = () => {
    const phases = [
        {
            id: "PHASE 01",
            status: "MANAGED BY LEAD",
            title: "Discovery",
            icon: <FaSearch className="text-secondary w-6 h-6" />,
            desc: "The Project Lead works directly with you to extract requirements, define KPIs, and understand the technical landscape. We don't just build; we strategize.",
            bullets: ["Stakeholder Interviews", "Technical Feasibility Study", "Success Metric Definition"],
            image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            side: "left"
        },
        {
            id: "PHASE 02",
            status: "LEAD DRIVEN",
            title: "Architecture",
            icon: <FaProjectDiagram className="text-secondary w-6 h-6" />,
            desc: "Before a single line of code is written, our Project Lead designs the blueprint. We select the stack, design the DB schema, and map out the UI/UX flow for maximum scale.",
            details: [
                { label: "System Design", value: "SCALABLE CORE" },
                { label: "UI Mapping", value: "USER CENTRIC" }
            ],
            image: "https://images.unsplash.com/photo-1503387762-592dea58ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            side: "right"
        },
        {
            id: "PHASE 03",
            status: "SYNCED EXECUTION",
            type: "SPECIALIST TEAM",
            title: "Execution",
            icon: <FaCode className="text-secondary w-6 h-6" />,
            desc: "This is where the magic happens. Our niche specialists (Frontend, Backend, DevOps) work in synchronized sprints while the Project Lead manages the technical debt.",
            team: [
                { role: "Frontend Specialist", tech: "React, Tailwind, Framer", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
                { role: "Backend Specialist", tech: "Node, SQL, Cloud Architect", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&facearea&facepad=2&w=256&h=256&q=80" }
            ],
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            side: "left"
        },
        {
            id: "PHASE 04",
            status: "FINAL POLISH",
            title: "Quality Assurance",
            icon: <FaCheckCircle className="text-secondary w-6 h-6" />,
            desc: "Every module is rigorously tested. The Project Lead performs the final code review to ensure it meets our elite standards before the final launch.",
            labels: ["MANUAL REVIEW", "LOAD TESTING", "EDGE CHECKS"],
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            side: "right"
        }
    ];

    return (
        <div className="bg-white min-h-screen pt-24 pb-20">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-24">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-secondary font-bold text-xs uppercase tracking-widest mb-6"
                >
                    Engineered for Excellence
                </motion.span>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-6xl font-bold text-secondary mb-6 leading-tight"
                >
                    High-Level Oversight.<br />
                    <span className="text-primary">Specialized Execution.</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-3xl mx-auto text-gray-500 text-lg leading-relaxed"
                >
                    We bridge the gap between visionary leadership and technical mastery. Our workflow ensures that every line of code aligns with your business goals through a dedicated Project Lead and a hand-picked team of specialists.
                </motion.p>
            </div>

            {/* Timeline Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Vertical Center Line */}
                <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gray-200 hidden md:block"></div>

                <div className="space-y-24 md:space-y-48">
                    {phases.map((phase, index) => (
                        <div key={index} className={`flex flex-col md:flex-row items-center gap-12 ${phase.side === 'right' ? 'md:flex-row-reverse' : ''}`}>

                            {/* Card Side */}
                            <motion.div
                                initial={{ opacity: 0, x: phase.side === 'left' ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="w-full md:w-1/2"
                            >
                                <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-50 relative overflow-hidden group hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-500">

                                    {/* Top Metadata */}
                                    <div className="flex justify-between items-center mb-8">
                                        <span className="text-gray-400 font-bold text-xs tracking-widest">{phase.id}</span>
                                        <div className="flex gap-2">
                                            {phase.type && <span className="px-3 py-1 bg-black text-white text-[10px] font-bold rounded-full uppercase tracking-tighter">{phase.type}</span>}
                                            <span className="px-3 py-1 bg-primary text-secondary text-[10px] font-bold rounded-full uppercase tracking-tighter shadow-sm">{phase.status}</span>
                                        </div>
                                    </div>

                                    {/* Icon & Title */}
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 bg-gray-50 rounded-2xl group-hover:bg-primary transition-colors duration-300">
                                            {phase.icon}
                                        </div>
                                        <h3 className="text-3xl font-bold text-secondary">{phase.title}</h3>
                                    </div>

                                    <p className="text-gray-500 leading-relaxed mb-8 text-lg">{phase.desc}</p>

                                    {/* Conditional Render Based on Content Type */}
                                    {phase.bullets && (
                                        <ul className="space-y-3">
                                            {phase.bullets.map((bullet, i) => (
                                                <li key={i} className="flex items-center gap-3 text-secondary font-medium">
                                                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                                    {bullet}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {phase.details && (
                                        <div className="flex gap-4">
                                            {phase.details.map((detail, i) => (
                                                <div key={i} className="flex-1 bg-gray-50 p-4 rounded-xl">
                                                    <span className="block text-[10px] text-primary font-black uppercase mb-1">{detail.label}</span>
                                                    <span className="text-secondary font-bold text-sm">{detail.value}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {phase.team && (
                                        <div className="space-y-4">
                                            {phase.team.map((member, i) => (
                                                <div key={i} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
                                                    <img src={member.img} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt={member.role} />
                                                    <div>
                                                        <span className="block text-sm font-bold text-secondary">{member.role}</span>
                                                        <span className="text-xs text-gray-500 uppercase tracking-tighter font-black">{member.tech}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {phase.labels && (
                                        <div className="flex flex-wrap gap-2">
                                            {phase.labels.map((label, i) => (
                                                <span key={i} className="px-4 py-2 bg-gray-50 text-[10px] font-black text-secondary rounded-lg uppercase tracking-tighter border border-gray-100">
                                                    {label}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {/* Connection Indicator Dot */}
                                    <div className={`absolute top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-5 h-5 bg-white border-2 border-primary rounded-full z-20 ${phase.side === 'left' ? '-right-14.5' : '-left-14.5'}`}>
                                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Image Side */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="w-full md:w-1/2"
                            >
                                <div className="rounded-[40px] overflow-hidden shadow-2xl relative aspect-[16/10] group">
                                    <img src={phase.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={phase.title} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                </div>
                            </motion.div>

                        </div>
                    ))}
                </div>
            </div>

            {/* Experience Section */}
            <Experience />
        </div>
    );
};

export default AboutPage;
