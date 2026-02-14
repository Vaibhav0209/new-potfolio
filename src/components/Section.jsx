import React from 'react';

const Section = ({ id, className = "", children, title, subtitle }) => {
    return (
        <section id={id} className={`py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto ${className}`}>
            {(title || subtitle) && (
                <div className="mb-16 text-center">
                    {subtitle && (
                        <span className="block text-primary font-bold tracking-widest uppercase mb-3 text-sm">
                            {subtitle}
                        </span>
                    )}
                    {title && (
                        <h2 className="text-3xl md:text-4xl font-black text-secondary uppercase tracking-tight">
                            {title}
                        </h2>
                    )}
                    <div className="w-16 h-1 bg-primary mx-auto mt-4"></div>
                </div>
            )}
            {children}
        </section>
    );
};

export default Section;
