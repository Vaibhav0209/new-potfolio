import React from 'react';
import Section from './Section';

const Process = () => {
    const steps = [
        {
            num: "01",
            title: "Discovery",
            desc: "Deep-dive into goals, target audience, and current challenges to align stakeholder requirements."
        },
        {
            num: "02",
            title: "Strategy & Blueprint",
            desc: "Creating the roadmap, visual wireframes, or technical blueprints that define the target state."
        },
        {
            num: "03",
            title: "Execution",
            desc: "Phase-based implementation—be it coding, designing, or filming—following industry best practices."
        },
        {
            num: "04",
            title: "Refinement & Delivery",
            desc: "Quality checks, final polish, and seamless handover with ongoing support."
        }
    ];

    return (
        <Section id="process" title="My Professional Approach" subtitle="Workflow" className="bg-white">
            <div className="relative mt-12">
                {/* Connection Line (Desktop) */}
                <div className="hidden md:block absolute top-[28px] left-[12.5%] w-[75%] h-0.5 bg-slate-200 z-0"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative z-10 flex flex-col items-center text-center group">
                            <div className="w-14 h-14 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center font-bold text-secondary text-lg mb-6 group-hover:border-primary group-hover:bg-primary transition-all duration-300 shadow-sm relative">
                                {step.num}
                                {/* Step Indicator Glow */}
                                <div className="absolute inset-0 rounded-full bg-primary/20 scale-0 group-hover:scale-150 transition-transform duration-500 -z-10"></div>
                            </div>
                            <h3 className="font-bold text-xl mb-4 text-secondary uppercase tracking-tight group-hover:text-primary transition-colors">{step.title}</h3>
                            <p className="text-primary/60 leading-relaxed max-w-xs">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default Process;
