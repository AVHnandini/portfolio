import React from 'react';
import { BookOpen, Award, ShieldAlert, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
  {
    icon: <BookOpen className="text-blue-500" size={24} />,
    title: 'Data Science Student',
    desc: 'Deep diving into analytical algorithms, model development, and system architectures.',
  },
  {
    icon: <Cpu className="text-purple-500" size={24} />,
    title: 'AWS & Backend Systems',
    desc: 'Passionate about building scalable serverless systems using Node.js and Java.',
  },
  {
    icon: <Award className="text-amber-500" size={24} />,
    title: 'Hackathon Contender',
    desc: 'Won multiple prizes at Udgama 1.0 and RVR & JC Sports Hackathons.',
  },
  {
    icon: <ShieldAlert className="text-rose-500" size={24} />,
    title: 'Rigorous Problem Solver',
    desc: 'Consistently practicing Data Structures, Algorithms, and Object-Oriented design.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mb-3"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 p-8 md:p-10 rounded-3xl glass-card relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-bl-full pointer-events-none" />
            
            <h3 className="text-2xl font-bold font-heading text-slate-800 dark:text-white mb-6">
              My Academic & Technical Journey
            </h3>
            
            <p className="text-slate-650 dark:text-slate-350 leading-relaxed mb-6 font-sans text-base">
              I am a **B.Tech Computer Science and Engineering (Data Science)** student at the esteemed **RVR & JC College of Engineering**. As an aspiring cloud and systems architect, I dedicate my focus to building solid, secure, and highly scalable cloud-native integrations.
            </p>
            
            <p className="text-slate-650 dark:text-slate-350 leading-relaxed mb-8 font-sans text-base">
              My technical passion thrives at the intersection of **Cloud Computing, Backend Development, AI, and algorithmic Problem Solving**. In every project I undertake, my goal is to craft efficient backend operations that empower sleek, modern, and highly interactive user interfaces.
            </p>

            {/* Micro-stats grid */}
            <div className="grid grid-cols-3 gap-4 border-t border-slate-200/50 dark:border-slate-800/40 pt-6">
              <div>
                <span className="block text-2xl font-extrabold text-blue-600 dark:text-blue-400 font-heading">
                  RVRJC
                </span>
                <span className="text-xs uppercase tracking-wider text-slate-400 font-medium font-sans">
                  Institution
                </span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-purple-600 dark:text-purple-400 font-heading">
                  5th
                </span>
                <span className="text-xs uppercase tracking-wider text-slate-400 font-medium font-sans">
                  Branch Rank
                </span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-amber-500 dark:text-amber-400 font-heading">
                  2+
                </span>
                <span className="text-xs uppercase tracking-wider text-slate-400 font-medium font-sans">
                  Hackathon Gold
                </span>
              </div>
            </div>
          </motion.div>

          {/* Core Values Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-2xl glass-card border border-slate-100 dark:border-slate-900 shadow-sm hover:shadow-md hover:border-blue-500/20 dark:hover:border-blue-400/20 hover:scale-[1.02] transition-all duration-300 flex flex-col gap-4"
              >
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-fit shadow-inner">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold font-heading text-slate-800 dark:text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
