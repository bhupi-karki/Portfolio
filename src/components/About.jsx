import React from 'react';
import { motion } from 'framer-motion';
import { aboutInfo, assets } from '../assets/assets';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-dark-100 scroll-mt-24"
    >
      <div className="container mx-auto px-6">

        
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          About <span className="text-purple">Me</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12 text-sm md:text-base">
          Let me tell you a bit about myself and what I love doing.
        </p>

        
        <div className="flex flex-col md:flex-row items-center gap-12">

        
          <div className="w-full md:w-1/2 rounded-2xl overflow-hidden">
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="w-full h-full object-cover rounded-2xl"
              src={assets.profileImg}
              alt="Profile"
            />
          </div>

     
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <div className="rounded-2xl p-6 md:p-8">

              <h3 className="text-2xl font-semibold mb-6">
                My Journey
              </h3>

              <p className="text-gray-400 mb-6 text-sm md:text-base leading-relaxed">
                I am a passionate Computer Engineering student currently in my
                 5th semester, driven by curiosity and a strong interest 
                 in building real-world software solutions. My journey began
                  with C, C++, and Python, where I developed a solid 
                  foundation in programming and problem-solving. Today, I am 
                  actively exploring full-stack development, working with HTML, CSS,
                   JavaScript, React, backend technologies, and MySQL to
                    create dynamic user-friendly web applications.
                     I enjoy turning ideas into practical projects and continuously challenge myself to
                      learn, grow, and stay updated with modern technologies.
              </p>


              <p className="text-gray-400 mb-8 text-sm md:text-base leading-relaxed">
                When I'm not coding, you can find me exploring new technologies,
                contributing to open-source projects, or indulging in my love for
                gaming and music. I believe in the power of technology to create
                positive change and am excited to be on this journey of learning
                and growth in software development.
              </p>

              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {aboutInfo.map((data, index) => (
                  <div
                    key={index}
                    className="bg-dark-300 rounded-xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
                  >
                    <div className="text-purple text-4xl mb-4">
                      <data.icon />
                    </div>
                    <h4 className="text-lg font-semibold mb-2">
                      {data.title}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {data.description}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

export default About;