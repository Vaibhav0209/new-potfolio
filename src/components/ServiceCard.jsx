import React from 'react';

const ServiceCard = ({ title, items, icon }) => {
    return (
        <div className="bg-white p-8 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
            {/* Yellow accent corner */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-full group-hover:bg-primary transition-colors duration-300"></div>

            <div className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>

            <h3 className="text-xl font-bold text-secondary mb-4 uppercase tracking-wide group-hover:text-primary transition-colors">{title}</h3>

            <ul className="space-y-3">
                {items.map((item, index) => (
                    <li key={index} className="flex items-center text-primary/60 text-sm">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ServiceCard;
