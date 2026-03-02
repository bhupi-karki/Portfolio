import {
  FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer,
  FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs,
  FaFire, FaDatabase, FaCloud, FaRobot
} from "react-icons/fa";


import profileImg from "./profile1.jpg";
import projectImg1 from "./login.png";
import projectImg2 from "./project4.avif";
import projectImg3 from "./calculator.png";



export const assets = {
  profileImg,
  projectImg1,
  projectImg2,
  projectImg3
  
};



export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['React', 'Vue.js', 'Angular', 'TypeScript']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express', 'Django', 'Laravel']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase']
  },
  {
  title: 'Programming Languages',
  icon: FaCode,
  description: 'Building strong programming foundations with structured logic and problem-solving skills.',
  tags: ['C', 'C++', 'Python']
 },
 
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'Webpack', 'Figma', 'Jest']
  }
];



export const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg2,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Markdown"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  {
     title: "Login App",
     description: 'A Simple Login App allows users to enter a username and password to access a system. It checks the credentials and grants access if they are correct.',
     image: projectImg1,
     tech: ['HTML', 'CSS', 'JavaScript'],
     icons: [FaNodeJs, FaStripe],
     demo: "#",
     code: "#",
  },
  {
      title: "Basic Calculator",
      description: "A simple calculator that performs basic arithmetic operations like addition, subtraction, multiplication, and division.",
      image: projectImg3,
      tech: ['HTML', 'CSS', 'JavaScript'],
      icons: [FaVuejs, FaFire],
      demo: "#",
      code: "#",
  }
 

];