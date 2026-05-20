import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const ThemeToggle = ({ isDark, setIsDark }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setIsDark(!isDark)}
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full shadow-lg glass border border-slate-200/50 dark:border-slate-800/50 hover:shadow-blue-500/10 focus:outline-none transition-all duration-300"
      aria-label="Toggle Theme"
    >
      <div className="relative w-6 h-6 flex items-center justify-center">
        {isDark ? (
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="text-amber-400"
          >
            <Sun size={24} fill="currentColor" />
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0, rotate: 90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="text-indigo-600"
          >
            <Moon size={24} fill="currentColor" />
          </motion.div>
        )}
      </div>
    </motion.button>
  );
};

export default ThemeToggle;
