import React from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

const ContactPage = () => {
    return (
        <main className="bg-white pt-32 pb-20">
            <div className="max-w-6xl mx-auto px-6 md:px-12">

                {/* Simple Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-7xl font-black text-secondary mb-6 tracking-tight">
                        Get In <span className="text-primary">Touch</span>
                    </h1>
                    <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto">
                        Have a project in mind? Let's talk about how we can work together.
                    </p>
                </motion.div>

                {/* Contact Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-8"
                    >
                        <h2 className="text-3xl font-bold text-secondary mb-8">Contact Information</h2>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                                    <FaEnvelope size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Email</p>
                                    <p className="text-lg font-bold text-secondary">hello@vaibhav.dev</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                                    <FaPhoneAlt size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Phone</p>
                                    <p className="text-lg font-bold text-secondary">+91 98765 43210</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                                    <FaMapMarkerAlt size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Location</p>
                                    <p className="text-lg font-bold text-secondary">Remote / Hubli, India</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-slate-50 p-8 md:p-10 rounded-3xl"
                    >
                        <h2 className="text-2xl font-bold text-secondary mb-6">Send a Message</h2>

                        <form className="space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-secondary mb-2">Name</label>
                                <input
                                    type="text"
                                    placeholder="Your name"
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-secondary mb-2">Email</label>
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-secondary mb-2">Subject</label>
                                <input
                                    type="text"
                                    placeholder="How can I help?"
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-secondary mb-2">Message</label>
                                <textarea
                                    rows="4"
                                    placeholder="Tell me about your project..."
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-secondary text-white font-bold py-4 rounded-xl hover:bg-primary hover:text-secondary transition-all flex items-center justify-center gap-2 group"
                            >
                                <FaPaperPlane className="group-hover:translate-x-1 transition-transform" />
                                Send Message
                            </button>
                        </form>
                    </motion.div>

                </div>

            </div>
        </main>
    );
};

export default ContactPage;
