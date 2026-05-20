import React from 'react';
import { Award, Cloud, Cpu, Database, Brain, BarChart } from 'lucide-react';
import { motion } from 'framer-motion';

const certifications = [
  {
    id: 1,
    title: 'OCI 2025 Certified Foundations Associate',
    issuer: 'Oracle Cloud Infrastructure',
    icon: <Database className="text-red-500" size={24} />,
    color: 'hover:border-red-500/30 dark:hover:border-red-500/20',
    logoGlow: 'bg-red-500/10 dark:bg-red-500/5',
    tag: 'Cloud Core',
  },
  {
    id: 2,
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Skill Builder',
    icon: <Cloud className="text-amber-500" size={24} />,
    color: 'hover:border-amber-500/30 dark:hover:border-amber-500/20',
    logoGlow: 'bg-amber-500/10 dark:bg-amber-500/5',
    tag: 'AWS Specialist',
  },
  {
    id: 3,
    title: 'Compute, Storage & Generative AI Badges',
    issuer: 'AWS Educate Program',
    icon: <Cpu className="text-orange-500" size={24} />,
    color: 'hover:border-orange-500/30 dark:hover:border-orange-500/20',
    logoGlow: 'bg-orange-500/10 dark:bg-orange-500/5',
    tag: 'Practical Badge',
  },
  {
    id: 4,
    title: 'Generative AI Foundations Program',
    issuer: 'Google Cloud Skill Boost',
    icon: <Brain className="text-blue-500" size={24} />,
    color: 'hover:border-blue-500/30 dark:hover:border-blue-500/20',
    logoGlow: 'bg-blue-500/10 dark:bg-blue-500/5',
    tag: 'Generative AI',
  },
  {
    id: 5,
    title: 'Data Analytics Job Simulation Cert',
    issuer: 'Deloitte',
    icon: <BarChart className="text-emerald-500" size={24} />,
    color: 'hover:border-emerald-500/30 dark:hover:border-emerald-500/20',
    logoGlow: 'bg-emerald-500/10 dark:bg-emerald-500/5',
    tag: 'Job Simulation',
  },
  {
    id: 6,
    title: 'Deep Learning Specialization Certification',
    issuer: 'Udemy Academic Program',
    icon: <Award className="text-rose-500" size={24} />,
    color: 'hover:border-rose-500/30 dark:hover:border-rose-500/20',
    logoGlow: 'bg-rose-500/10 dark:bg-rose-500/5',
    tag: 'Deep Learning',
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-6 md:px-12 relative overflow-hidden">
      {/* Background glow spot */}
      <div className="absolute top-1/2 left-1/3 w-[350px] h-[350px] bg-purple-500/5 rounded-full filter blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mb-3">
            Academic Credentials
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto font-sans">
            A verified list of professional cloud associations, analytical job simulations, and deep learning certifications.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`p-6 rounded-3xl glass-card border border-slate-100 dark:border-slate-800/10 hover:scale-[1.01] hover:shadow-lg dark:hover:shadow-black/20 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-all duration-300 flex items-start gap-4 ${cert.color}`}
            >
              {/* Badge Icon Frame */}
              <div className={`p-4.5 rounded-2xl shadow-inner border border-slate-200/10 flex items-center justify-center shrink-0 ${cert.logoGlow}`}>
                {cert.icon}
              </div>

              {/* Text content details */}
              <div className="flex flex-col gap-1.5 min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500 dark:text-blue-400 font-sans">
                  {cert.tag}
                </span>
                <h3 className="text-base font-bold font-heading text-slate-800 dark:text-white leading-tight truncate-two-lines">
                  {cert.title}
                </h3>
                <span className="text-xs text-slate-400 dark:text-slate-450 font-sans">
                  {cert.issuer}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
