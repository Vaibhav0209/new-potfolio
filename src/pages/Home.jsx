import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <main>
            <Hero />
            <About />
            <Services />
            {/* <Projects /> */}
            <Process />
            <Testimonials />
            {/* <Contact /> */}
        </main>
    );
};

export default Home;
