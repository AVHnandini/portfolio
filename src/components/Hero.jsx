import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, FileText, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.jpg';

const roles = [
  'AWS & Backend Enthusiast',
  'Java Developer',
  'Hackathon Winner',
];

const Hero = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [typing, setTyping] = useState(true);
  const [typedText, setTypedText] = useState('');

  // Auto typewriter animation
  useEffect(() => {
    let timer;
    if (typing) {
      if (charIdx < roles[roleIdx].length) {
        timer = setTimeout(() => {
          setTypedText((prev) => prev + roles[roleIdx][charIdx]);
          setCharIdx((prev) => prev + 1);
        }, 85);
      } else {
        // Full word typed, pause before deleting
        timer = setTimeout(() => {
          setTyping(false);
        }, 2200);
      }
    } else {
      if (charIdx > 0) {
        timer = setTimeout(() => {
          setTypedText((prev) => prev.slice(0, -1));
          setCharIdx((prev) => prev - 1);
        }, 40);
      } else {
        // Full word deleted, shift to next word
        setRoleIdx((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timer);
  }, [charIdx, roleIdx, typing]);

  const handleDownloadVirtualResume = () => {
    // Generate virtual resume printable layout or mock file download
    const win = window.open('', '_blank');
    win.document.write(`
      <html>
        <head>
          <title>Anala Venkata Hema Nandini - Resume</title>
          <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
        </head>
        <body class="bg-gray-550 py-10 px-6 font-sans text-gray-800">
          <div class="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
            <header class="border-b-2 border-blue-600 pb-6 mb-6">
              <h1 class="text-3xl font-bold text-gray-900">Anala Venkata Hema Nandini</h1>
              <p class="text-blue-600 font-semibold text-lg">AWS & Backend Enthusiast | Java Developer | Hackathon Winner</p>
              <div class="flex gap-4 mt-2 text-sm text-gray-500">
                <span>📧 nandini@example.com</span>
                <span>🔗 linkedin.com/in/hema-nandini-anala-a46108289</span>
                <span>🐙 github.com/AVHnandini</span>
              </div>
            </header>

            <section class="mb-6">
              <h2 class="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-3">Education</h2>
              <div class="flex justify-between font-semibold text-gray-800">
                <span>B.Tech in Computer Science and Engineering (Data Science)</span>
                <span>Present</span>
              </div>
              <p class="text-gray-600">RVR & JC College of Engineering</p>
            </section>

            <section class="mb-6">
              <h2 class="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-3">Core Technical Skills</h2>
              <p class="text-gray-700 leading-relaxed">
                <strong>Languages:</strong> Java, Python, C, JavaScript, SQL, Rust Beginner<br/>
                <strong>Backend & Cloud:</strong> Node.js, Express.js, AWS Lambda, API Gateway, DynamoDB<br/>
                <strong>Databases & Front-end:</strong> MongoDB, MySQL, Firebase, React.js<br/>
                <strong>Theoretical Foundations:</strong> Data Structures & Algorithms, Object-Oriented Programming (OOPS), DBMS
              </p>
            </section>

            <section class="mb-6">
              <h2 class="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-3">Key Projects</h2>
              <div class="mb-3">
                <h3 class="font-bold text-gray-800">CloudPulse - Cloud-Based Monitoring System</h3>
                <p class="text-gray-600">Built using React.js, AWS Lambda, API Gateway, and DynamoDB. Tracked website uptime and response latency.</p>
              </div>
              <div>
                <h3 class="font-bold text-gray-800">RustGuard - Rust Code Security Analyzer</h3>
                <p class="text-gray-600">Identified unsafe conditions and logic boundary issues using assert check models and analytical dashboards.</p>
              </div>
            </section>

            <section class="mb-6">
              <h2 class="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-3">Hackathon Victories & Certifications</h2>
              <ul class="list-disc pl-5 text-gray-600">
                <li>1st Prize – Udgama 1.0 Hackathon</li>
                <li>1st Prize – Sports Hackathon at RVR & JC College</li>
                <li>Oracle Cloud Infrastructure 2025 Certified Foundations Associate</li>
                <li>AWS Cloud Practitioner Essentials – AWS Skill Builder</li>
              </ul>
            </section>
            
            <p class="text-center text-xs text-gray-400 mt-10">Portfolio Virtual Resume Generated Dynamically</p>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Visual background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full filter blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-2/3 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/10 dark:bg-purple-500/5 rounded-full filter blur-[80px] pointer-events-none -z-10" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Profile Image Container - Mobile First: Top, Desktop: Beside Text */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 80,
              damping: 15,
              delay: 0.1,
            }}
            className="relative select-none group"
          >
            {/* Pulsing Glowing Background Circles */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-full filter blur-xl opacity-35 dark:opacity-25 group-hover:opacity-60 dark:group-hover:opacity-40 transition-opacity duration-500 animate-pulse-slow" />
            
            {/* Outer Spinning Border */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-blue-600 via-transparent to-purple-600 animate-spin-slow opacity-60" />

            {/* Premium Circular Frame */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2.5 glass shadow-2xl flex items-center justify-center">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-white/50 dark:border-slate-800/40 relative shadow-inner">
                {/* Floating Animation Layer */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-full h-full"
                >
                  <img
                    src={profileImg}
                    alt="Anala Venkata Hema Nandini"
                    className="w-full h-full object-cover object-center scale-[1.03] transition-transform duration-700 group-hover:scale-110"
                    loading="eager"
                  />
                </motion.div>
              </div>

              {/* Decorative Tech Overlay Ring */}
              <div className="absolute -bottom-2 -right-2 p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg border-2 border-white dark:border-slate-900 text-xs font-bold font-sans tracking-wide uppercase select-none animate-float">
                B.Tech CSE
              </div>
            </div>
          </motion.div>
        </div>

        {/* Text Presentation - Mobile: Bottom, Desktop: Left */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          {/* Welcome Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-slate-200/50 dark:border-slate-800/50 mb-6 text-sm font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase font-sans shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            <span>Available for Opportunities</span>
          </motion.div>

          {/* Heading Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-heading text-slate-900 dark:text-white leading-tight tracking-tight mb-4"
          >
            Hi, I'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 dark:from-blue-400 dark:via-purple-400 dark:to-white">
              Nandini
            </span>
          </motion.h1>

          {/* Role Typewriter text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="h-10 sm:h-12 flex items-center justify-center lg:justify-start mb-6"
          >
            <span className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-350 cursor-blink font-sans">
              {typedText}
            </span>
          </motion.div>

          {/* Intro statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed mb-10 font-sans"
          >
            Enthusiastic and driven software engineering student specializing in{' '}
            <strong className="text-slate-900 dark:text-white font-semibold">
              AWS Cloud Ecosystems
            </strong>{' '}
            and{' '}
            <strong className="text-slate-900 dark:text-white font-semibold">
              robust Backend Architectures
            </strong>
            . Eager to solve real-world complexities through robust, highly-scalable software integrations.
          </motion.p>

          {/* Call-to-action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-12"
          >
            <button
              onClick={handleDownloadVirtualResume}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-blue-500/25 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 font-sans"
            >
              <FileText size={18} />
              <span>Get Virtual Resume</span>
            </button>

            <a
              href="#contact"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full glass border border-slate-200/60 dark:border-slate-800/40 text-slate-800 dark:text-white font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 font-sans shadow-sm"
            >
              <span>Contact Me</span>
              <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Social connections */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-4"
          >
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold font-sans">
              Connect:
            </span>
            <div className="flex gap-3">
              {[
                { icon: <Github size={20} />, href: 'https://github.com/AVHnandini', label: 'GitHub' },
                { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/hema-nandini-anala-a46108289', label: 'LinkedIn' },
                { icon: <Mail size={20} />, href: 'mailto:nandini@example.com', label: 'Email' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full glass border border-slate-200/50 dark:border-slate-800/50 text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 hover:shadow-md hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-350"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
