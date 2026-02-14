import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaDatabase, FaRobot, FaCode } from 'react-icons/fa';
import { SiTailwindcss, SiJavascript, SiNextdotjs } from 'react-icons/si';

const Hero = () => {

    // Configuration for the rotating icons
    const icons = [
        { Icon: SiNextdotjs, color: "#000000" },   // Next.js (Black/White)
        { Icon: SiTailwindcss, color: "#06B6D4" }, // Tailwind
        { Icon: FaDatabase, color: "#336791" },    // SQL (Generic Database icon)
        { Icon: FaReact, color: "#61DAFB" },       // React
        { Icon: SiJavascript, color: "#F7DF1E" },  // JavaScript
        { Icon: FaRobot, color: "#FF5722" },       // AI Tool (Robot Icon)
    ];

    return (
        <div id="home" className="relative bg-white pt-24 pb-12 overflow-hidden min-h-screen flex items-center">

            {/* Side Bars */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 md:w-16 h-48 md:h-64 bg-primary hidden lg:block"></div>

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
                            <h2 className="text-3xl md:text-5xl font-black text-secondary uppercase tracking-tighter mb-2">
                                HI THERE!
                            </h2>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: 64 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="h-1 bg-primary ml-1"
                            />
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-5xl md:text-7xl font-bold text-secondary mb-6 tracking-tight"
                        >
                            <span className="text-secondary">I'M</span>{' '}
                            <span className="text-transparent relative" style={{ WebkitTextStroke: "2px #FFC107" }}>
                                VAIBHAV
                                <motion.span
                                    className="absolute top-0 left-0 text-primary opacity-0"
                                    animate={{ opacity: [0, 1, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                                    style={{ WebkitTextStroke: "0px" }}
                                >
                                    VAIBHAV
                                </motion.span>
                            </span>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="flex flex-col items-start gap-2 mb-8"
                        >
                            <span className="bg-primary px-3 py-1 font-bold text-sm tracking-widest uppercase text-secondary">
                                BACKEND ARCHITECT
                            </span>
                            <span className="bg-black text-white px-3 py-1 font-bold text-xs tracking-widest uppercase">
                                FULL STACK DEVELOPER
                            </span>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                            className="mt-4 text-gray-500 text-sm md:text-base max-w-lg leading-relaxed mb-8"
                        >
                            Specializing in scalable backend systems, high-performance APIs, and modern web architectures.
                            Let's build technology that drives your business forward.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.6 }}
                        >
                            <a href="#about" className="inline-block bg-black text-white text-sm font-bold px-8 py-3 rounded-full hover:bg-gray-800 transition-all transform hover:scale-105 uppercase tracking-wider shadow-lg">
                                Discover More
                            </a>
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
                                className="relative z-20 w-[240px] h-[240px] md:w-[350px] md:h-[350px] rounded-full flex items-center justify-center group"
                            >
                                {/* Code Icon - Using solid primary color without gradient overlay */}
                                <FaCode className="relative z-10 text-primary w-32 h-32 md:w-48 md:h-48 drop-shadow-glow" />

                                {/* Subtle pulse animation for the icon */}
                                <motion.div
                                    className="absolute inset-0 bg-primary opacity-10 rounded-full"
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </motion.div>

                            {/* Rotating Ring Container */}
                            <motion.div
                                className="absolute inset-[0px] md:inset-[0px] rounded-full z-10"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            >
                                {/* Ring Border */}
                                <div className="absolute inset-0 rounded-full border border-gray-200"></div>

                                {/* Active Arc Segment */}
                                <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-primary opacity-50" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 50%)' }}></div>
                            </motion.div>

                            {/* 
                    Icon Placement Container
                    We separate the rotation of the container from the rotation of the icons to keep them upright.
                 */}
                            <motion.div
                                className="absolute inset-[-25px] md:inset-[-45px] rounded-full z-20 pointer-events-none"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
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
                                                className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-xl border border-gray-100 text-2xl md:text-3xl"
                                                style={{ color: item.color }}
                                                // Counter-rotate to keep icon upright
                                                animate={{ rotate: -360 }}
                                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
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
