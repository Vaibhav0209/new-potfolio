import React from 'react';
import Section from './Section';

const About = () => {
    // Mapping user's skills to the 4 quadrants styling
    const pillars = [
        {
            title: "Full Stack & Apps",
            desc: "Engineering high-performance web and mobile applications with React, Next.js, and modern backend architectures.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
            )
        },
        {
            title: "UI/UX Mastery",
            desc: "Designing intuitive interfaces and seamless user journeys that convert visitors into loyal customers.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg>
            )
        },
        {
            title: "Brand Identity",
            desc: "Crafting professional logos and visual branding that make your business stand out in a crowded market.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
            )
        },
        {
            title: "Video Arts",
            desc: "Transforming raw footage into engaging stories through post-production, VFX, and motion graphics.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            )
        }
    ];

    return (
        <Section id="about" className="bg-white">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
                {/* Left Side: Title & Intro */}
                <div className="lg:w-1/3 pt-8">
                    <h2 className="text-4xl md:text-5xl font-serif text-secondary leading-tight mb-8">
                        Core Pillars of<br />Excellence.
                    </h2>
                    <p className="text-primary/60 leading-relaxed text-lg">
                        Systemic stability is not accidental. It is the result of rigorous planning, governance, and technical mastery.
                        I bring a holistic approach to development, merging backend logic with creative design.
                    </p>
                </div>

                {/* Right Side: 2x2 Grid */}
                <div className="lg:w-2/3 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-100">
                        {pillars.map((item, index) => (
                            <div key={index} className="p-10 border-b border-r border-slate-100 hover:bg-background transition-colors group">
                                <div className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-serif text-secondary mb-3">{item.title}</h3>
                                <p className="text-sm text-primary/60 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default About;
