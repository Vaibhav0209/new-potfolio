import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Section from '../components/Section';
import { FaLayerGroup, FaMobileAlt, FaPalette, FaPenNib, FaVideo, FaChartLine, FaArrowRight, FaRocket, FaGem, FaShieldAlt, FaTerminal, FaFingerprint, FaBezierCurve, FaPalette as FaColor, FaFilm, FaChartBar } from 'react-icons/fa';

const ParallaxSection = ({ service, index }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const springScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    // Multi-layered parallax
    const yBgText = useTransform(springScroll, [0, 1], [-250, 250]);
    const yImage = useTransform(springScroll, [0, 1], [150, -150]);
    const yContent = useTransform(springScroll, [0, 1], [50, -50]);
    const rotate = useTransform(springScroll, [0, 1], [-5, 5]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    const isEven = index % 2 === 0;

    return (
        <section ref={ref} className="min-h-screen flex items-center relative overflow-hidden py-40 bg-white">
            {/* Background Narrative Parallax */}
            <motion.div
                style={{ y: yBgText }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[18vw] font-black whitespace-nowrap pointer-events-none select-none text-slate-100/60 z-0 tracking-tighter"
            >
                {service.id.toUpperCase()}
            </motion.div>

            <div className={`max-w-[110rem] mx-auto px-6 md:px-12 flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-24 relative z-10`}>

                {/* Content Side */}
                <motion.div
                    style={{ opacity, y: yContent }}
                    className="w-full md:w-3/5"
                >
                    <div className="flex items-center gap-6 mb-10">
                        <div className="w-20 h-20 bg-secondary text-primary rounded-[2rem] flex items-center justify-center text-3xl shadow-2xl shadow-primary/20 transform -rotate-12">
                            {service.icon}
                        </div>
                        <div>
                            <span className="text-primary font-black text-xs uppercase tracking-[0.6em] block mb-2">Technical Mastery</span>
                            <span className="text-secondary font-bold text-lg italic tracking-tighter">0{index + 1} / Strategy</span>
                        </div>
                    </div>

                    <h2 className="text-5xl md:text-8xl font-black text-secondary mb-10 leading-[0.9] tracking-tighter">
                        {service.title.split(' ')[0]} <br />
                        <span className="text-primary italic font-light">{service.title.split(' ').slice(1).join(' ')}</span>
                    </h2>

                    <p className="text-slate-400 text-2xl leading-relaxed mb-12 max-w-3xl font-medium">
                        {service.longDesc}
                    </p>

                    <div className="grid grid-cols-2 gap-8 mb-16">
                        {service.features.map((feature, i) => (
                            <div key={i} className="flex flex-col gap-2 group cursor-default">
                                <div className="w-8 h-1 bg-primary/20 group-hover:w-full group-hover:bg-primary transition-all duration-500"></div>
                                <span className="text-secondary font-black text-xs uppercase tracking-widest">{feature.name}</span>
                                <span className="text-slate-400 text-[10px] font-bold uppercase">{feature.desc}</span>
                            </div>
                        ))}
                    </div>

                    <motion.a
                        href="/contact"
                        whileHover={{ x: 20 }}
                        className="inline-flex items-center gap-6 group"
                    >
                        <div className="w-16 h-16 bg-secondary text-white rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-secondary transition-all duration-500 shadow-xl">
                            <FaArrowRight size={20} />
                        </div>
                        <span className="text-secondary font-black uppercase tracking-[0.4em] text-sm border-b-2 border-transparent group-hover:border-primary pb-1 transition-all">Secure Quote</span>
                    </motion.a>
                </motion.div>

                {/* Visual Side (The Image Card) */}
                <motion.div
                    style={{ y: yImage, rotate, scale, opacity }}
                    className="w-full md:w-2/5 relative"
                >
                    <div className="relative aspect-[4/5] md:aspect-square">
                        {/* The Large Visual Container */}
                        <div className="absolute inset-0 bg-white rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden group">
                            {/* The Real Image the user asked for */}
                            <img
                                src={service.image}
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                                alt={service.title}
                            />

                            {/* Overlay Tech Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-secondary/80 via-secondary/20 to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-1000"></div>

                            {/* Floating Micro-UI */}
                            <div className="absolute top-10 left-10 right-10 flex justify-between items-start pointer-events-none">
                                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white">
                                    {service.subIcon}
                                </div>
                                <div className="bg-primary p-3 rounded-full text-secondary shadow-2xl animate-bounce">
                                    <FaRocket size={12} />
                                </div>
                            </div>
                        </div>

                        {/* Decorative floating badge */}
                        <motion.div
                            animate={{ y: [0, -30, 0], rotate: [-15, -10, -15] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="absolute -bottom-10 -right-10 bg-secondary text-white p-10 rounded-[3rem] shadow-2xl border-4 border-white hidden lg:block"
                        >
                            <span className="text-primary text-4xl font-black block mb-1">99%</span>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Success Rate</span>
                        </motion.div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

const ServicesPage = () => {
    const services = [
        {
            id: "Stack",
            title: "Full Stack Systems",
            icon: <FaLayerGroup />,
            subIcon: <FaTerminal />,
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
            longDesc: "Architecting high-performance digital foundations. We don't just write code; we build resilient infrastructures that power enterprise-scale applications.",
            features: [
                { name: "Node / Go Core", desc: "Extreme Speed" },
                { name: "SQL Ops", desc: "Data Integrity" },
                { name: "Cloud Native", desc: "Scalable Core" },
                { name: "API Engine", desc: "Seamless Sync" }
            ]
        },
        {
            id: "Mobile",
            title: "App Engineering",
            icon: <FaMobileAlt />,
            subIcon: <FaFingerprint />,
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
            longDesc: "Fluid mobile experiences that bridge the gap between device and user. Native-grade performance with cross-platform efficiency.",
            features: [
                { name: "React Native", desc: "Unified Flow" },
                { name: "Offline Sync", desc: "Zero Downtime" },
                { name: "Bio-Security", desc: "User Trust" },
                { name: "Push Logic", desc: "Retention" }
            ]
        },
        {
            id: "Design",
            title: "UI/UX Strategy",
            icon: <FaPalette />,
            subIcon: <FaBezierCurve />,
            image: "https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&w=1200&q=80",
            longDesc: "Human-centric design systems driven by behavioral data. We create interfaces that users don't just use, but love.",
            features: [
                { name: "Atomic Design", desc: "Consistency" },
                { name: "User Journey", desc: "Path to Conversion" },
                { name: "Prototyping", desc: "Rapid Iteration" },
                { name: "UX Audit", desc: "Bias Free" }
            ]
        },
        {
            id: "Identity",
            title: "Brand Arts",
            icon: <FaPenNib />,
            subIcon: <FaColor />,
            image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
            longDesc: "Visual storytelling that commands market authority. Designing the visual DNA of the next generation of industry leaders.",
            features: [
                { name: "Modern Icons", desc: "Visual Peak" },
                { name: "Color Theory", desc: "Emotional Hook" },
                { name: "Guidelines", desc: "Scaled Brand" },
                { name: "Print Ready", desc: "Cross Media" }
            ]
        },
        {
            id: "Cinema",
            title: "Video & VFX",
            icon: <FaVideo />,
            subIcon: <FaFilm />,
            image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80",
            longDesc: "Cinematic production designed for the digital native. Stopping the scroll with high-impact motion and visual wizardry.",
            features: [
                { name: "4K Edit", desc: "Razor Sharp" },
                { name: "VFX / 3D", desc: "Surreal Reach" },
                { name: "Sound FX", desc: "Immersive" },
                { name: "Viral Hook", desc: "Max Reach" }
            ]
        },
        {
            id: "Growth",
            title: "SEO & Stats",
            icon: <FaChartLine />,
            subIcon: <FaChartBar />,
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
            longDesc: "Engineered visibility and data-driven scaling. We don't guess; we use cold, hard data to dominate the search results.",
            features: [
                { name: "Semantic SEO", desc: "Topic Auth" },
                { name: "Tech Audit", desc: "Google Peak" },
                { name: "Growth Loop", desc: "Self Scaling" },
                { name: "Funneling", desc: "ROAS Focused" }
            ]
        }
    ];

    return (
        <main className="bg-white">
            {/* Master Header */}
            <div className="pt-48 pb-40 bg-secondary relative min-h-screen flex items-center overflow-hidden">
                <div className="absolute inset-0">
                    {/* Darker, more premium grid */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-secondary via-secondary to-transparent"></div>

                    {/* Massive Floating Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 0.05, x: 0 }}
                        transition={{ duration: 2 }}
                        className="absolute bottom-0 left-0 text-[30vw] font-black text-white leading-none whitespace-nowrap select-none pointer-events-none"
                    >
                        ELITE
                    </motion.div>
                </div>

                <div className="max-w-[110rem] mx-auto px-6 md:px-12 relative z-10 w-full">
                    <div className="max-w-6xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-4 bg-primary/10 border border-primary/20 px-6 py-2 rounded-full mb-12"
                        >
                            <FaGem className="text-primary text-xs" />
                            <span className="text-primary font-black text-[10px] uppercase tracking-[0.5em]">Industry Leading Services</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-7xl md:text-[14rem] font-black text-white leading-[0.8] mb-12 tracking-tighter"
                        >
                            THE <span className="text-primary">CORE</span> <br />
                            OF YOUR <span className="italic font-light opacity-50">FUTURE.</span>
                        </motion.h1>

                        <div className="flex flex-col md:flex-row gap-16 md:items-end justify-between">
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-slate-400 text-2xl md:text-4xl font-medium leading-relaxed max-w-3xl"
                            >
                                Delivering high-end technical solutions with architectural precision. We are the engineering partner for visionaries.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 }}
                                className="flex gap-6 min-w-[400px]"
                            >
                                <div className="bg-white/5 backdrop-blur-md p-10 rounded-[3.5rem] border border-white/10 flex-1">
                                    <span className="block text-primary text-6xl font-black mb-2 tracking-tighter">10+</span>
                                    <span className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em] leading-none">Global Experts</span>
                                </div>
                                <div className="bg-primary/5 backdrop-blur-md p-10 rounded-[3.5rem] border border-primary/20 flex-1">
                                    <span className="block text-white text-6xl font-black mb-2 tracking-tighter">24/7</span>
                                    <span className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em] leading-none">Live Support</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Animated Scroll Visual */}
                <div className="absolute bottom-20 left-12 flex flex-col items-center gap-6">
                    <span className="text-primary text-[10px] font-black uppercase tracking-[0.6em] -rotate-90 origin-left ml-2">Exploration</span>
                    <motion.div
                        animate={{ height: [40, 100, 40] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="w-px bg-primary shadow-2xl shadow-primary/50"
                    ></motion.div>
                </div>
            </div>

            {/* Service Portfolios */}
            <div className="bg-white">
                {services.map((service, index) => (
                    <ParallaxSection key={index} service={service} index={index} />
                ))}
            </div>

            {/* Ultra CTA */}
            <Section className="py-40 bg-white">
                <div className="bg-secondary rounded-[5rem] p-16 md:p-40 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
                    <div className="relative z-10">
                        <h2 className="text-6xl md:text-[8rem] font-black text-white leading-none tracking-tighter mb-16">
                            LOCKED & <br /> <span className="text-primary">LOADED.</span>
                        </h2>
                        <a href="/contact" className="inline-block bg-primary text-secondary font-black px-20 py-8 rounded-full hover:bg-white hover:text-secondary transition-all transform hover:scale-110 uppercase tracking-[0.5em] text-sm shadow-[0_30px_60px_-15px_rgba(255,193,7,0.4)]">
                            Initiate Launch
                        </a>
                    </div>
                </div>
            </Section>
        </main>
    );
};

export default ServicesPage;
