import React from 'react';
import { Github } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'AI Gym Trainer',
    description: 'Advanced AI-powered application that predicts body physique and muscle growth for fitness enthusiasts.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48',
    technologies: ['Python', 'Machine Learning', 'React'],
    github: 'https://github.com/abush26',
    color: 'from-blue-500 to-purple-500'
  },
  {
    title: 'Coming Soon',
    description: 'Exciting new project in development. Stay tuned for updates!',
    image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d',
    technologies: ['Under Development'],
    github: '#',
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Coming Soon',
    description: 'Another innovative project in the works. Details coming soon!',
    image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd',
    technologies: ['Under Development'],
    github: '#',
    color: 'from-pink-500 to-orange-500'
  },
];

function Projects() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <motion.div 
          key={index} 
          className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 group"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
          whileHover={{ y: -10 }}
        >
          <div className="aspect-video relative overflow-hidden">
            <motion.img 
              src={project.image}
              alt={project.title}
              className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8 }}
            />
          </div>
          
          <div className="p-6 relative">
            <motion.h3 
              className="text-xl font-bold mb-2 text-white"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {project.title}
            </motion.h3>
            
            <motion.p 
              className="text-gray-400 mb-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {project.description}
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-2 mb-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {project.technologies.map((tech, i) => (
                <span 
                  key={i} 
                  className={`px-3 py-1 bg-gray-700 rounded-full text-sm text-white`}
                >
                  {tech}
                </span>
              ))}
            </motion.div>
            
            <div className="flex gap-4">
              <motion.a 
                href={project.github}
                className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={20} />
                <span>Code</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default Projects;
