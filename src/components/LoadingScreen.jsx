import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1600; // 1.6s loading duration
    const interval = 20; // 20ms steps
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 200);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden">
      {/* Decorative Blur Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-600 rounded-full mix-blend-screen filter blur-[90px] opacity-25 animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600 rounded-full mix-blend-screen filter blur-[100px] opacity-25 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="relative flex flex-col items-center z-10">
        {/* Glowing Progress Circle */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="72"
              cy="72"
              r="64"
              className="stroke-slate-800"
              strokeWidth="4"
              fill="transparent"
            />
            <motion.circle
              cx="72"
              cy="72"
              r="64"
              className="stroke-blue-500"
              strokeWidth="5"
              fill="transparent"
              strokeDasharray="402"
              strokeDashoffset={402 - (402 * progress) / 100}
              style={{
                filter: 'drop-shadow(0 0 8px #3b82f6)',
              }}
            />
          </svg>
          <div className="flex flex-col items-center justify-center">
            <span className="text-3xl font-bold font-sans text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* Text Details */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center"
        >
          <h1 className="text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-purple-300 font-sans">
            ANALA VENKATA HEMA NANDINI
          </h1>
          <p className="text-slate-400 text-sm mt-2 tracking-wider uppercase font-sans">
            AWS & Backend Enthusiast | Developer Portfolio
          </p>
        </motion.div>
      </div>

      {/* Modern scan lines overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
    </div>
  );
};

export default LoadingScreen;
