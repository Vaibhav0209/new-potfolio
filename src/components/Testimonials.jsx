import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const testimonials = [
    {
        name: "John Doe",
        role: "CEO, TechInnovate",
        content: "Vaibhav is an exceptional backend architect. He delivered our complex reporting system ahead of schedule and with zero bugs. Truly a professional!",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        rating: 5
    },
    {
        name: "Jane Smith",
        role: "Product Manager, CreativeFlow",
        content: "The API development work was top-notch. Secure, scalable, and perfectly documented. It made our frontend integration incredibly smooth.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        rating: 5
    },
    {
        name: "Mike Johnson",
        role: "Founder, StartupLink",
        content: "Rarely do you find a developer who understands both the technical and business sides so well. The optimization work saved us thousands in cloud costs.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        rating: 5
    },
    {
        name: "Sarah Williams",
        role: "CTO, DataMesh",
        content: "Excellent communication and even better code. The database schema redesign was a masterclass in efficiency. 10/10 would recommend!",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <Section id="testimonials" title="What Clients Say" subtitle="Testimonials" className="bg-gray-50 overflow-hidden">
            <div className="relative">
                {/* Infinite Scrolling Marquee Effect */}
                <div className="flex gap-6 overflow-hidden py-10">
                    <motion.div
                        className="flex gap-6 flex-nowrap"
                        animate={{
                            x: [0, -1032], // Adjust base on card width + gap
                        }}
                        transition={{
                            duration: 30,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    >
                        {/* Duplicate list to create seamless loop */}
                        {[...testimonials, ...testimonials].map((testimonial, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 w-[300px] md:w-[450px] bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative group"
                            >
                                <div className="absolute top-6 right-8 text-primary/20 group-hover:text-primary transition-colors">
                                    <FaQuoteLeft size={40} />
                                </div>

                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <FaStar key={i} className="text-primary w-4 h-4" />
                                    ))}
                                </div>

                                <p className="text-gray-600 mb-8 italic leading-relaxed text-lg">
                                    "{testimonial.content}"
                                </p>

                                <div className="flex items-center gap-4">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-14 h-14 rounded-full object-cover border-2 border-primary"
                                    />
                                    <div>
                                        <h4 className="font-bold text-secondary">{testimonial.name}</h4>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Gradient Fades for masking */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>
            </div>
        </Section>
    );
};

export default Testimonials;
