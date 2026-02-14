import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from './Section';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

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
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(1);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setItemsPerPage(2);
            } else {
                setItemsPerPage(1);
            }
        };

        handleResize(); // Initial check
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    // Auto-play
    useEffect(() => {
        const interval = setInterval(nextTestimonial, 6000);
        return () => clearInterval(interval);
    }, [currentIndex]);

    // Get visible items based on current index and items per page
    const visibleTestimonials = [];
    for (let i = 0; i < itemsPerPage; i++) {
        visibleTestimonials.push(testimonials[(currentIndex + i) % testimonials.length]);
    }

    return (
        <Section id="testimonials" title="Client Stories" subtitle="Testimonials" className="bg-background relative overflow-hidden py-32">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-accent/20 rounded-bl-[10rem] -z-10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-secondary/10 rounded-tr-[10rem] -z-10 blur-3xl"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-4">

                {/* Carousel Container */}
                <div className="flex gap-8 justify-center min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {visibleTestimonials.map((testimonial, i) => (
                            <motion.div
                                key={`${currentIndex}-${i}`} // Unique key to trigger animation
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="w-full md:w-1/2 bg-white p-10 md:p-12 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden flex flex-col"
                            >
                                {/* Decorative Top Border */}
                                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-secondary to-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

                                {/* Quote Icon */}
                                <FaQuoteLeft className="text-secondary/20 text-6xl absolute top-8 right-8 group-hover:text-secondary/40 transition-colors duration-500" />

                                {/* Stars */}
                                <div className="flex gap-1 mb-8">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <FaStar key={i} className="text-secondary w-5 h-5 shadow-sm" />
                                    ))}
                                </div>

                                {/* Content */}
                                <p className="font-serif text-xl md:text-2xl text-primary leading-relaxed mb-10 italic relative z-10 flex-grow">
                                    "{testimonial.content}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-5 border-t border-slate-100 pt-8 mt-auto">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-secondary rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
                                        <img
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md relative z-10"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary text-lg uppercase tracking-wide">{testimonial.name}</h4>
                                        <p className="text-sm text-secondary font-medium tracking-wider">{testimonial.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Controls */}
                <div className="flex justify-center items-center gap-6 mt-16">
                    <button
                        onClick={prevTestimonial}
                        className="w-14 h-14 rounded-full border-2 border-primary/20 flex items-center justify-center text-primary   transition-all duration-300 hover:shadow-lg"
                    >
                        <FaChevronLeft size={20} />
                    </button>

                    {/* Pagination Dots */}
                    <div className="flex gap-3">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`h-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-10 bg-primary' : 'w-3 bg-primary/20 hover:bg-primary/40'}`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextTestimonial}
                        className="w-14 h-14 rounded-full border-2 border-primary/20 flex items-center justify-center text-primary   transition-all duration-300 hover:shadow-lg"
                    >
                        <FaChevronRight size={20} />
                    </button>
                </div>

            </div>
        </Section>
    );
};

export default Testimonials;
