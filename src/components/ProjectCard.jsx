import React from "react";

const ProjectCard = ({ title, description, image, tech = [] }) => {
  return (
    <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300">

      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 sm:h-56 object-cover"
      />

      <div className="p-5">

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-semibold mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-4">
          {description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item, index) => (
            <span
              key={index}
              className="text-xs bg-purple-500 text-black px-3 py-1 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <a
            href="#"
            className="flex-1 text-center bg-purple-500 text-black py-2 rounded-lg text-sm font-medium hover:bg-purple-600 transition duration-300"
          >
            Demo
          </a>
          <a
            href="#"
            className="flex-1 text-center border border-purple-500 py-2 rounded-lg text-sm font-medium hover:bg-purple-500 hover:text-black transition duration-300"
          >
            Code
          </a>
        </div>

      </div>
    </div>
  );
};

export default ProjectCard;