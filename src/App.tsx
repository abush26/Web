import React, { useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink, ChevronDown, Code2, Rocket, Sparkles, Brain, Cpu, Globe, Palette, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Timeline from './components/Timeline';
import Projects from './components/Projects';

function App() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const glowVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: {
      scale: 1.2,
      opacity: [0.4, 0.2, 0.4],
      transition: {
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse"
      }
    }
  };

  const skills = [
    {
      category: "Frontend",
      icon: <Palette className="w-8 h-8" />,
      items: [
        { name: "HTML/CSS", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "React", level: 88 },
        { name: "Next.js", level: 85 },
        { name: "Angular.js", level: 82 },
        { name: "Bootstrap", level: 90 },
        { name: "Tailwind CSS", level: 88 }
      ],
      color: "from-pink-500 to-rose-500",
      description: "Crafting beautiful and responsive user interfaces with modern web technologies."
    },
    {
      category: "Backend",
      icon: <Cpu className="w-8 h-8" />,
      items: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "PHP", level: 82 },
        { name: "MongoDB", level: 80 },
        { name: "MySQL", level: 85 },
        { name: "Flask", level: 80 }
      ],
      color: "from-cyan-500 to-blue-500",
      description: "Building robust and scalable server-side applications and APIs."
    },
    {
      category: "Programming",
      icon: <Code2 className="w-8 h-8" />,
      items: [
        { name: "Python", level: 88 },
        { name: "Java", level: 82 },
        { name: "Git", level: 85 },
        { name: "Machine Learning", level: 80 }
      ],
      color: "from-purple-500 to-indigo-500",
      description: "Strong foundation in programming languages and software development."
    },
    {
      category: "Tools",
      icon: <Brain className="w-8 h-8" />,
      items: [
        { name: "Figma", level: 85 },
        { name: "Git", level: 88 },
        { name: "VS Code", level: 90 },
        { name: "DevTools", level: 85 }
      ],
      color: "from-amber-500 to-orange-500",
      description: "Proficient with modern development tools and workflows."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100">
      {/* Hero Section */}
      <section className="min-h-screen relative overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
          <motion.div
            variants={glowVariants}
            initial="initial"
            animate="animate"
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]"
          />
          <motion.div
            variants={glowVariants}
            initial="initial"
            animate="animate"
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]"
          />
          <div className="absolute inset-0 backdrop-blur-3xl" />
        </motion.div>
        
        <div className="relative z-10 min-h-screen flex flex-col justify-center items-center px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.div
              variants={itemVariants}
              className="mb-6 flex items-center justify-center space-x-4"
            >
              <span className="h-[1px] w-12 bg-gradient-to-r from-blue-500 to-purple-500"></span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 uppercase tracking-wider font-semibold">Software Developer</span>
              <span className="h-[1px] w-12 bg-gradient-to-r from-purple-500 to-blue-500"></span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-transparent bg-clip-text"
            >
              Yeabsira Feleke
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl md:text-2xl mb-8 text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400"
            >
              Passionate Full Stack Developer
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex gap-6 justify-center mb-12"
            >
              <motion.a
                href="https://github.com/abush26"
                target="_blank"
                className="p-3 rounded-full bg-dark-800/50 backdrop-blur-lg hover:bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/yeabsira-feleke-29a988286/"
                target="_blank"
                className="p-3 rounded-full bg-dark-800/50 backdrop-blur-lg hover:bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                href="mailto:birabiro26@gmail.com"
                className="p-3 rounded-full bg-dark-800/50 backdrop-blur-lg hover:bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={24} />
              </motion.a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex gap-4 justify-center"
            >
              <motion.a 
                href="#projects" 
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
              <motion.a 
                href="#contact" 
                className="px-8 py-3 border border-gray-700 hover:border-purple-500 rounded-full font-semibold transition-all duration-300 hover:bg-purple-500/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Me
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 1, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-8"
          >
            <ChevronDown size={32} className="text-gray-500" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 md:px-8 bg-[#0d0d12]">
        <motion.div 
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              About Me
            </span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="aspect-square relative overflow-hidden rounded-2xl group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4"
                alt="Profile"
                className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent opacity-60"></div>
            </motion.div>

            <div className="space-y-8">
              <p className="text-xl leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                Hi! I'm Yeabsira, a passionate software developer with a focus on full stack development. 
                I love building user-friendly applications and working in teams to make great ideas come to life. 
                Recently graduated, I bring fresh perspectives and a strong foundation in modern web technologies.
              </p>
              <p className="text-xl leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                I served as the High Communication and Embassy Coordinator for the Association of African Students in India for 2 years,
                where I developed strong leadership and coordination skills while managing international relationships.
              </p>

              <motion.a 
                href="#contact"
                className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Connect
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 md:px-8 bg-[#0a0a0f] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />
        
        <motion.div 
          className="max-w-6xl mx-auto relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              Skills & Expertise
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className={`relative p-6 rounded-2xl backdrop-blur-lg border border-gray-800 cursor-pointer overflow-hidden
                  ${selectedSkill === index ? 'bg-dark-800/80' : 'bg-dark-800/50'}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                onClick={() => setSelectedSkill(selectedSkill === index ? null : index)}
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0`}
                  initial={false}
                  animate={{ 
                    opacity: selectedSkill === index ? 0.1 : 0,
                    scale: selectedSkill === index ? 1.1 : 1
                  }}
                  transition={{ duration: 0.3 }}
                />

                <motion.div 
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${skill.color} p-4 mb-6
                    flex items-center justify-center relative group`}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-20 transition-opacity"
                  />
                  {skill.icon}
                </motion.div>

                <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">
                  {skill.category}
                </h3>

                <AnimatePresence>
                  {selectedSkill === index ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <p className="text-gray-400 text-sm mb-4">{skill.description}</p>
                      {skill.items.map((item, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-300">{item.name}</span>
                            <span className="text-gray-400">{item.level}%</span>
                          </div>
                          <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full bg-gradient-to-r ${skill.color}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${item.level}%` }}
                              transition={{ duration: 0.8, delay: 0.1 }}
                            />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <ul className="space-y-2">
                      {skill.items.map((item, i) => (
                        <li key={i} className="text-gray-400 flex items-center gap-2">
                          <Zap size={12} className={`text-gradient-${skill.color}`} />
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-4 md:px-8 bg-[#0d0d12]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              Featured Projects
            </span>
          </h2>
          <Projects />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 md:px-8 bg-[#0a0a0f] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />
        
        <motion.div 
          className="max-w-6xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              Let's Create Something Amazing
            </span>
          </h2>
          <p className="text-xl mb-12 text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
            I'm always excited to connect with fellow creators and innovators.
          </p>
          <div className="flex flex-col items-center gap-6">
            <motion.a 
              href="mailto:birabiro26@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold text-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={24} />
              birabiro26@gmail.com
            </motion.a>
            <motion.p
              className="text-lg text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Phone: +91 9711601228
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-[#0a0a0f] text-gray-500 text-center border-t border-gray-800/30">
        <p>© 2024 Yeabsira Feleke. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;