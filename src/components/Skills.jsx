import React from "react";
import { motion } from "framer-motion";
import { skills } from "../assets/assets";

const Skills = () => {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-16 bg-gray-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          My <span className="text-purple-500">Skills</span>
        </h2>

        <p className="text-gray-400 text-center max-w-xl mx-auto mb-12 text-sm sm:text-base">
          Technologies I'm working with to bring ideas to life.
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:-translate-y-2 transition duration-300"
            >
              {/* Icon + Title */}
              <div className="flex items-center gap-4 mb-4">
                <skill.icon className="text-purple-500 w-10 h-10" />
                <h3 className="text-lg font-semibold">{skill.title}</h3>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4">
                {skill.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-purple-500 text-black text-xs px-3 py-1 rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </motion.section>
  );
};

export default Skills;