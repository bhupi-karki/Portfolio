import { jsxDEV } from "react/jsx-dev-runtime";
import React from 'react';

import Hero from '../components/Hero';
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

const Home = () => {
    return (
        <div>
            <Hero/>
            <About/>
            <Skills/>
            <Projects/>
            <Contact/>

        </div>
    );
}
export default Home;