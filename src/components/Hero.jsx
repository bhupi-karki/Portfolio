import React from 'react';
import { motion } from "framer-motion";
import { assets } from '../assets/assets';


const Hero = () => {
    return (
        <motion.div
            initial = {{ opacity: 0, y: -50 }}
            whileInView = {{ opacity: 1, y: 0 }}
            animate = {{ opacity: 1, y: 0 }}
            transition = {{ duration: 0.5, ease: "easeInOut" }}
            viewport = {{ once: true }}
            id = 'home'
            className = 'min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1e3c72] to-[#2a5298] text-white'
         >
            <div className = 'container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>

                <div className = 'md:w-1/2 mb-10 md:mb-0'>
                    <h1 className = 'text-4xl md:text-6xl font-bold mb-6'>
                        Hi, I'm <span  className = 'text-purple-400'>Bhupendra</span>
                    </h1>
                    <h2 className = 'text-2xl md:text-4xl font-semibold mb-6 typewriter max-w-md'>
                        Full stack developer</h2>
                    <p className = 'text-lg text-gray-300 mb-8'>I am learning full-stack web development and 
                        creating projects to improve my skills and experience.</p>

                        <div className = 'flex space-x-4'>
                            <a href="#Projects" className = 'bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300'>View Work</a>
                            <a href = "#Contact" className = 'bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-6 rounded-lg transition duration-300'>Contact me</a>
                        </div>

                </div>
                <div className="md:w-1/2 flex justify-center">
                   <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden
                   absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-600
                    opacity-70">
                        <motion.img
                            src={assets.profileImg}
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full border-4 border-white z-10"
                            
                            animate={{y:[0,-20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
                        />
                       
                   </div>
                </div>

            </div>
        </motion.div>   

    )
}

export default Hero;