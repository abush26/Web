import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';

const timelineData = [
  {
    year: '2023 - Present',
    company: 'Tech Solutions Inc.',
    title: 'Senior Full Stack Developer',
    description: 'Leading development of enterprise web applications using React and Node.js.',
    color: 'from-blue-500 to-purple-500'
  },
  {
    year: '2021 - 2023',
    company: 'Digital Innovations',
    title: 'Full Stack Developer',
    description: 'Developed and maintained multiple client projects using modern web technologies.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    year: '2019 - 2021',
    company: 'StartUp Labs',
    title: 'Frontend Developer',
    description: 'Focused on creating responsive and interactive user interfaces.',
    color: 'from-pink-500 to-orange-500'
  },
];

function Timeline() {
  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-4 md:left-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform -translate-x-1/2"></div>
      
      <div className="space-y-12">
        {timelineData.map((item, index) => (
          <motion.div 
            key={index} 
            className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            {/* Dot */}
            <motion.div 
              className={`absolute left-4 md:left-1/2 w-4 h-4 bg-gradient-to-r ${item.color} rounded-full transform -translate-x-1/2
                shadow-lg shadow-purple-500/20 z-20`}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.5 }}
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-white to-purple-500 opacity-0"
                animate={{
                  opacity: [0, 0.5, 0],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "loop",
                }}
              />
            </motion.div>
            
            {/* Content */}
            <motion.div 
              className={`ml-12 md:ml-0 md:w-1/2 p-6 bg-dark-800/50 backdrop-blur-lg rounded-lg border border-gray-800/50
                relative group overflow-hidden`}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Background Gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              />
              
              {/* Year Badge */}
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={16} className="text-purple-400" />
                <span className="text-sm font-semibold text-purple-400">{item.year}</span>
              </div>
              
              {/* Company and Title */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Briefcase size={20} className={`text-gradient-${item.color}`} />
                  {item.company}
                </h3>
                <h4 className="text-lg text-gray-400">{item.title}</h4>
              </div>
              
              {/* Description */}
              <p className="mt-4 text-gray-300 relative">
                <ChevronRight size={16} className="absolute -left-4 top-1 text-purple-400" />
                {item.description}
              </p>
              
              {/* Hover Effect */}
              <motion.div
                className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Timeline;