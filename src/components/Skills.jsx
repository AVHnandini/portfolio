import React from 'react';
import { Code, Cloud, Database, Layers } from 'lucide-react';
import { motion as framerMotion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <Code className="text-blue-500" size={20} />,
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'C', level: 80 },
      { name: 'JavaScript', level: 85 },
      { name: 'SQL', level: 85 },
      { name: 'Rust (Beginner)', level: 40 },
    ],
  },
  {
    title: 'Backend & Cloud Systems',
    icon: <Cloud className="text-purple-500" size={20} />,
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'AWS Lambda', level: 75 },
      { name: 'API Gateway', level: 75 },
    ],
  },
  {
    title: 'Databases & Storage',
    icon: <Database className="text-teal-500" size={20} />,
    skills: [
      { name: 'DynamoDB', level: 70 },
      { name: 'MongoDB', level: 75 },
      { name: 'MySQL', level: 85 },
      { name: 'Firebase', level: 80 },
    ],
  },
  {
    title: 'Core CS, Frameworks & Tools',
    icon: <Layers className="text-amber-500" size={20} />,
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Scikit-learn', level: 70 },
      { name: 'DSA', level: 85 },
      { name: 'OOPS', level: 90 },
      { name: 'DBMS', level: 85 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'VS Code', level: 90 },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 70,
      damping: 15,
    },
  },
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
      {/* Dynamic Background Blur Dots */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-500/5 rounded-full filter blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-blue-500/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mb-3">
            Core Competencies
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto font-sans">
            A comprehensive list of engineering languages, databases, cloud solutions, and foundational tools I employ to design systems.
          </p>
        </div>

        {/* Categories Grid */}
        <framerMotion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <framerMotion.div
              key={idx}
              variants={cardVariants}
              className="p-8 rounded-3xl glass-card border border-slate-100 dark:border-slate-800/20 shadow-sm flex flex-col gap-6"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
                <div className="p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl shadow-inner border border-slate-100 dark:border-slate-800/10">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills Items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-slate-700 dark:text-slate-300 font-sans">
                        {skill.name}
                      </span>
                      <span className="text-xs text-blue-500 dark:text-blue-400 font-semibold font-mono">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Styled Progress Bar Container */}
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200/20 dark:border-slate-800/10">
                      <framerMotion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: sIdx * 0.05 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-inner"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </framerMotion.div>
          ))}
        </framerMotion.div>
      </div>
    </section>
  );
};

export default Skills;
