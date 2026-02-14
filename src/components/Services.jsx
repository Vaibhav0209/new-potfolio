import React from 'react';
import Section from './Section';
import ServiceCard from './ServiceCard';
import { FaLayerGroup, FaMobileAlt, FaPalette, FaPenNib, FaVideo, FaChartLine } from 'react-icons/fa';

const Services = () => {
    const services = [
        {
            title: "Full Stack Development",
            icon: <FaLayerGroup className="w-full h-full" />,
            items: [
                "Custom Web Platforms",
                "Frontend & Backend Integration",
                "Scalable System Architecture"
            ]
        },
        {
            title: "App Development",
            icon: <FaMobileAlt className="w-full h-full" />,
            items: [
                "iOS & Android Solutions",
                "React Native Cross-platform",
                "Performance Optimization"
            ]
        },
        {
            title: "UI/UX Design",
            icon: <FaPalette className="w-full h-full" />,
            items: [
                "User Journey Mapping",
                "Hi-Fi Wireframes & Prototyping",
                "Modern Design Systems"
            ]
        },
        {
            title: "Logo & Brand Design",
            icon: <FaPenNib className="w-full h-full" />,
            items: [
                "Corporate Identity",
                "Typography & Color Theory",
                "Vector Graphics Scaling"
            ]
        },
        {
            title: "Video Editing",
            icon: <FaVideo className="w-full h-full" />,
            items: [
                "Post-production & VFX",
                "Motion Graphics",
                "Social Media Content"
            ]
        },
        {
            title: "SEO & Digital Strategy",
            icon: <FaChartLine className="w-full h-full" />,
            items: [
                "Search Engine Optimization",
                "Performance Marketing",
                "Conversion Rate Optimization"
            ]
        }
    ];

    return (
        <Section id="services" title="Services I Offer" subtitle="My Expertise" className="bg-background">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <ServiceCard key={index} {...service} />
                ))}
            </div>
        </Section>
    );
};

export default Services;
