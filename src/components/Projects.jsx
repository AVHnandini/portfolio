import React, { useState } from 'react';
import { ExternalLink, Github, Layers, X, Server, Shield, Sprout, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'CloudPulse',
    shortDesc: 'AWS serverless monitoring system tracking response latency and website status in real-time.',
    icon: <Server className="text-blue-500" size={28} />,
    gradient: 'from-blue-600 to-cyan-500',
    tags: ['React.js', 'AWS Lambda', 'API Gateway', 'DynamoDB'],
    fullDesc: 'CloudPulse is a cloud-native website monitoring system built to track service health, calculate uptime, and aggregate latency parameters. It uses serverless polling scripts running on AWS to ensure maximum uptime analysis, alerting developers immediately when endpoint anomalies occur.',
    features: [
      'Serverless endpoint execution via AWS Lambda',
      'Unified REST API endpoints managed by AWS API Gateway',
      'High-performance website status ledger in DynamoDB',
      'Dynamic real-time dashboard plotting responsive chart parameters',
      'User-specific tracking keys and configurable polling frequency',
    ],
    github: 'https://github.com/hemanandini-av/cloudpulse',
    demo: '#',
  },
  {
    id: 2,
    title: 'RustGuard',
    shortDesc: 'Static analysis and verification engine finding logical vulnerabilities and memory risks in Rust.',
    icon: <Shield className="text-purple-500" size={28} />,
    gradient: 'from-purple-600 to-indigo-500',
    tags: ['Rust', 'Static Analysis', 'Branch Checking', 'CLI'],
    fullDesc: 'RustGuard provides automated safety verification of Rust code blocks. By modeling logic constraints and analyzing branch executions, it highlights dangerous unsafe blocks, potential out-of-bounds array operations, and failed assertion paths before compile time.',
    features: [
      'Ast parsing of target Rust structures',
      'Automated branch logic mapping and verification constraints',
      'Unsafe code block vulnerability detection and tracking indicators',
      'Assert check verification scoring algorithms',
      'Responsive CLI interface and visual dashboard overlays',
    ],
    github: 'https://github.com/hemanandini-av/rustguard',
    demo: '#',
  },
  {
    id: 3,
    title: 'AgroConnect',
    shortDesc: 'A peer-to-peer digital agricultural marketplace bridging farmers directly to general consumers.',
    icon: <Sprout className="text-emerald-500" size={28} />,
    gradient: 'from-emerald-600 to-teal-500',
    tags: ['Node.js', 'Express.js', 'React.js', 'MongoDB'],
    fullDesc: 'AgroConnect reduces middleman overhead by providing an open transactional marketplace. Farmers list crops with digital verification certs while consumers buy produce directly, promoting hyper-local trading, supply transparency, and sustainable pricing models.',
    features: [
      'Direct peer-to-peer produce marketplace',
      'Verified farm authentication profile listings',
      'Flexible query search sorted by geography and category',
      'Transparent payment logs and pricing audit checks',
      'Consumer order history and transaction tracking panels',
    ],
    github: 'https://github.com/hemanandini-av/agroconnect',
    demo: '#',
  },
  {
    id: 4,
    title: 'Symptom Analysis',
    shortDesc: 'Intelligent AI-driven diagnostic virtual assistant offering predictive clinical guidance.',
    icon: <HeartPulse className="text-rose-500" size={28} />,
    gradient: 'from-rose-600 to-pink-500',
    tags: ['Scikit-learn', 'React.js', 'Flask', 'Python'],
    fullDesc: 'Symptom Analysis aggregates clinical diagnostic models into a simple conversational interface. By inputting physical health conditions, the system predicts high-probability concerns and outlines safe initial wellness behaviors before full consultation is scheduled.',
    features: [
      'Predictive clinical classifier built on custom Decision Trees',
      'Dynamic questionnaire adaptation based on initial user inputs',
      'Integrated glossary of common medical vocabulary guides',
      'Sleek circular wellness gauges and score overlays',
      'Interactive localized medical search tools',
    ],
    github: 'https://github.com/hemanandini-av/symptom-analysis',
    demo: '#',
  },
];

const Projects = () => {
  const [selectedProj, setSelectedProj] = useState(null);

  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mb-3">
            Selected Works
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto font-sans">
            Here are some major engineering projects I've built, ranging from serverless cloud infrastructures to secure code verification systems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => (
            <motion.div
              key={proj.id}
              whileHover={{ y: -8 }}
              className="group cursor-pointer rounded-3xl glass-card border border-slate-150 dark:border-slate-850 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-xl dark:hover:shadow-black/45 transition-all duration-300"
              onClick={() => setSelectedProj(proj)}
            >
              {/* Interactive Gradient Banner Header */}
              <div className={`h-40 bg-gradient-to-br ${proj.gradient} p-6 flex justify-between items-start relative overflow-hidden`}>
                {/* Decorative absolute graphic dots */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-10 -translate-y-10 filter blur-xl group-hover:scale-125 transition-transform duration-500" />
                
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-md">
                  {proj.icon}
                </div>

                <span className="flex items-center gap-1 px-3 py-1 bg-white/15 backdrop-blur-md border border-white/20 text-white rounded-full text-xs font-semibold uppercase tracking-wider font-sans">
                  <span>Explore Details</span>
                  <ExternalLink size={12} />
                </span>
              </div>

              {/* Card Body */}
              <div className="p-8 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-2xl font-bold font-heading text-slate-800 dark:text-white mb-3 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {proj.title}
                  </h3>
                  <p className="text-slate-550 dark:text-slate-400 text-sm leading-relaxed mb-6 font-sans">
                    {proj.shortDesc}
                  </p>
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2">
                  {proj.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850 text-slate-600 dark:text-slate-450 font-sans"
                    >
                      {tag}
                    </span>
                  ))}
                  {proj.tags.length > 3 && (
                    <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 font-sans">
                      +{proj.tags.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Modal Dialog */}
        <AnimatePresence>
          {selectedProj && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProj(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm pointer-events-auto"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="relative bg-white dark:bg-slate-950 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-850 max-h-[85vh] flex flex-col pointer-events-auto"
              >
                {/* Modal Header */}
                <div className={`p-6 bg-gradient-to-r ${selectedProj.gradient} text-white flex justify-between items-center`}>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-xl border border-white/20">
                      {selectedProj.icon}
                    </div>
                    <h3 className="text-2xl font-bold font-heading">{selectedProj.title}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedProj(null)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/25 border border-white/10 hover:scale-105 active:scale-95 transition-all text-white"
                    aria-label="Close Modal"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Modal Content Scrollable Area */}
                <div className="p-8 overflow-y-auto flex-grow space-y-6">
                  {/* Detailed Description */}
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-slate-400 font-bold font-sans mb-2">
                      Overview
                    </h4>
                    <p className="text-slate-650 dark:text-slate-350 text-sm leading-relaxed font-sans">
                      {selectedProj.fullDesc}
                    </p>
                  </div>

                  {/* Highlights/Features */}
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-slate-400 font-bold font-sans mb-3">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2">
                      {selectedProj.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-slate-600 dark:text-slate-400 text-sm font-sans">
                          <span className="text-blue-500 mt-1">✔</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack badges */}
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-slate-400 font-bold font-sans mb-3">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProj.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3.5 py-1.5 text-xs font-bold rounded-full bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border border-blue-100/50 dark:border-blue-900/10 font-sans"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer Controls */}
                <div className="p-6 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-200/50 dark:border-slate-800/40 flex items-center justify-end gap-3">
                  <a
                    href={selectedProj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-250 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold font-sans hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                  >
                    <Github size={14} />
                    <span>View Repository</span>
                  </a>
                  <a
                    href={selectedProj.demo}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold font-sans hover:opacity-90 shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 hover:scale-[1.02] transition-all"
                  >
                    <span>Launch Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
