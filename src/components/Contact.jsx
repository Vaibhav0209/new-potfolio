import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    return (
        <Section id="contact" className="bg-transparent">
            <div className="max-w-[110rem] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-12"
                    >
                        <h3 className="text-4xl md:text-6xl font-black text-secondary mb-10 leading-tight tracking-tighter">
                            Let's talk about <br />
                            your <span className="text-primary italic font-light">next big thing.</span>
                        </h3>
                        <p className="text-slate-400 text-xl md:text-2xl leading-relaxed mb-12 max-w-xl font-medium">
                            I'm currently available for elite-level engineering and design opportunities. Let's create something extraordinary.
                        </p>

                        <div className="space-y-10">
                            <div className="flex items-center gap-8 group">
                                <div className="w-20 h-20 bg-background rounded-[2.5rem] shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-all duration-500 transform group-hover:-rotate-6">
                                    <FaEnvelope size={24} />
                                </div>
                                <div>
                                    <span className="block text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-2">Architectural Inquiry</span>
                                    <span className="text-2xl md:text-3xl font-black text-secondary tracking-tighter">hello@vaibhav.dev</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-8 group">
                                <div className="w-20 h-20 bg-background rounded-[2.5rem] shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-all duration-500 transform group-hover:rotate-6">
                                    <FaPhoneAlt size={24} />
                                </div>
                                <div>
                                    <span className="block text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-2">Direct Channel</span>
                                    <span className="text-2xl md:text-3xl font-black text-secondary tracking-tighter">+91 98765 43210</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-8 group">
                                <div className="w-20 h-20 bg-background rounded-[2.5rem] shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-all duration-500 transform group-hover:-rotate-6">
                                    <FaMapMarkerAlt size={24} />
                                </div>
                                <div>
                                    <span className="block text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-2">Base Of Operations</span>
                                    <span className="text-2xl md:text-3xl font-black text-secondary tracking-tighter">Remote / Hubli, India</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-10 md:p-20 rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-50"
                    >
                        <form className="space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-secondary uppercase tracking-[0.4em]">Official Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full px-8 py-6 bg-background border-none rounded-3xl focus:ring-2 focus:ring-primary/20 transition-all text-secondary font-bold placeholder:text-slate-300 text-lg" />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-secondary uppercase tracking-[0.4em]">Secure Email</label>
                                    <input type="email" placeholder="john@example.com" className="w-full px-8 py-6 bg-background border-none rounded-3xl focus:ring-2 focus:ring-primary/20 transition-all text-secondary font-bold placeholder:text-slate-300 text-lg" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-secondary uppercase tracking-[0.4em]">Project Scope</label>
                                <input type="text" placeholder="How can I help?" className="w-full px-8 py-6 bg-background border-none rounded-3xl focus:ring-2 focus:ring-primary/20 transition-all text-secondary font-bold placeholder:text-slate-300 text-lg" />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-secondary uppercase tracking-[0.4em]">Submission Details</label>
                                <textarea rows="4" placeholder="Your project details..." className="w-full px-8 py-6 bg-background border-none rounded-3xl focus:ring-2 focus:ring-primary/20 transition-all text-secondary font-bold placeholder:text-slate-300 text-lg resize-none"></textarea>
                            </div>
                            <button className="w-full bg-secondary text-white font-black py-8 rounded-3xl flex items-center justify-center gap-4 hover:bg-primary hover:text-secondary transition-all transform hover:scale-[1.05] shadow-2xl uppercase tracking-[0.4em] text-sm group">
                                <FaPaperPlane className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                                Launch Message
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </Section>
    );
};

export default Contact;
