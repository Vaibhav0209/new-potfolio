import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaDatabase, FaRobot, FaCode } from 'react-icons/fa';
import { SiTailwindcss, SiJavascript, SiNextdotjs } from 'react-icons/si';
import { Link } from 'react-router-dom';

const Hero = () => {

    // Configuration for the rotating icons
    const icons = [
        { Icon: SiNextdotjs, color: "#2F4156" },   // Next.js (Navy)
        { Icon: SiTailwindcss, color: "#567C8D" }, // Tailwind (Teal)
        { Icon: FaDatabase, color: "#2F4156" },    // SQL (Navy)
        { Icon: FaReact, color: "#567C8D" },       // React (Teal)
        { Icon: SiJavascript, color: "#F7DF1E" },  // JavaScript
        { Icon: FaRobot, color: "#FF5722" },       // AI Tool (Robot Icon)
    ];

    return (
        <div id="home" className="relative bg-background pt-24 pb-12 overflow-hidden min-h-screen flex items-center">

            {/* Side Bars - Using Accent Color */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 md:w-16 h-48 md:h-64 bg-accent hidden lg:block rounded-r-full opacity-50"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">

                    {/* Text Content */}
                    <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left z-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="mb-4"
                        >
                            <h2 className="text-xl md:text-2xl font-medium text-secondary tracking-widest uppercase mb-2 font-sans">
                                Hello, I am
                            </h2>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: 64 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="h-0.5 bg-secondary ml-1"
                            />
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-6xl md:text-8xl font-serif font-bold text-primary mb-6 tracking-tight leading-none"
                        >
                            <span className="text-primary">Vaibhav</span>{' '}
                            <span className="text-transparent relative block text-4xl md:text-6xl mt-2 font-sans font-light text-secondary">
                                Backend Architect
                            </span>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="flex flex-col items-start gap-2 mb-8"
                        >

                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                            className="mt-4 text-primary/70 text-base md:text-lg max-w-lg leading-relaxed mb-8 font-light"
                        >
                            Specializing in scalable backend systems, high-performance APIs, and modern web architectures.
                            Building technology that drives logical business value.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}

                            transition={{ delay: 0.8, duration: 0.6 }}
                            className="flex gap-4"
                        >
                            {/* <a href="#about" className="inline-block bg-primary text-white text-sm font-bold px-8 py-3 rounded-full hover:bg-secondary transition-all transform hover:scale-105 uppercase tracking-wider shadow-lg">
                                Discover More
                            </a> */}
                            <Link to="/contact" className="inline-block border-2 border-primary text-primary text-sm font-bold px-8 py-3 rounded-full  transition-all transform hover:scale-105 uppercase tracking-wider shadow-lg">
                                Contact Me
                            </Link>
                        </motion.div>
                    </div>

                    {/* Visual Content - Rotating Ring */}
                    <div className="mt-16 lg:mt-0 lg:col-span-6 relative flex justify-center lg:justify-end items-center">

                        {/* Main Container Size */}
                        <div className="relative w-[320px] h-[320px] md:w-[500px] md:h-[500px] flex items-center justify-center">

                            {/* Center Content (Code Icon) */}
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                className="relative z-20 w-[240px] h-[240px] md:w-[350px] md:h-[350px] rounded-full flex items-center justify-center group bg-white shadow-2xl"
                            >
                                {/* Code Icon - Using solid primary color without gradient overlay */}
                                <FaCode className="relative z-10 text-primary w-32 h-32 md:w-48 md:h-48 drop-shadow-sm" />

                                {/* Subtle pulse animation for the icon */}
                                <motion.div
                                    className="absolute inset-0 bg-accent/30 rounded-full"
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                />
                            </motion.div>

                            {/* Rotating Ring Container */}
                            <motion.div
                                className="absolute inset-[0px] md:inset-[0px] rounded-full z-10"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                            >
                                {/* Ring Border */}
                                <div className="absolute inset-0 rounded-full border border-accent/50"></div>

                                {/* Active Arc Segment */}
                                <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-secondary opacity-60" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 50%)' }}></div>
                            </motion.div>

                            {/* 
                    Icon Placement Container
                    We separate the rotation of the container from the rotation of the icons to keep them upright.
                 */}
                            <motion.div
                                className="absolute inset-[-25px] md:inset-[-45px] rounded-full z-20 pointer-events-none"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                            >
                                {icons.map((item, index) => {
                                    const angleStep = 360 / icons.length;
                                    const angle = index * angleStep;

                                    return (
                                        <div
                                            key={index}
                                            className="absolute top-0 left-1/2 -ml-6 origin-bottom"
                                            style={{
                                                height: '50%', // Radius
                                                transform: `rotate(${angle}deg)`,
                                                transformOrigin: 'bottom center'
                                            }}
                                        >
                                            {/* The Icon itself - sits at the "top" of this spoke */}
                                            <motion.div
                                                className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-lg border border-accent/30 text-2xl md:text-3xl"
                                                style={{ color: item.color }}
                                                // Counter-rotate to keep icon upright
                                                animate={{ rotate: -360 }}
                                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                            >
                                                <item.Icon />
                                            </motion.div>
                                        </div>
                                    )
                                })}
                            </motion.div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
