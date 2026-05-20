import React from 'react';
import { Trophy, Medal, Users, Star, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const achievements = [
  {
    id: 1,
    title: '1st Prize – Udgama 1.0 Hackathon',
    desc: 'Secured the gold position for architecting innovative solutions under high-pressure constraints.',
    icon: <Trophy className="text-amber-500" size={24} />,
    color: 'from-amber-500/10 to-orange-500/10 hover:border-amber-500/30',
    tag: 'Victory',
  },
  {
    id: 2,
    title: '1st Prize – Sports Hackathon',
    desc: 'Championed the Hackathon at RVR & JC College by engineering a real-time community sports matchmaking platform.',
    icon: <Medal className="text-blue-500" size={24} />,
    color: 'from-blue-500/10 to-indigo-500/10 hover:border-blue-500/30',
    tag: 'Web System',
  },
  {
    id: 3,
    title: '3rd Prize – Mindsprint 2K25',
    desc: 'Won the third position at the Mindsprint 2K25 Hackathon by presenting highly optimized algorithmic ideas.',
    icon: <Award className="text-purple-500" size={24} />,
    color: 'from-purple-500/10 to-pink-500/10 hover:border-purple-500/30',
    tag: 'National Hackathon',
  },
  {
    id: 4,
    title: 'Branch Topper – 5th Position',
    desc: 'Ranked 5th in B.Tech Computer Science and Engineering (Data Science) for exceptional continuous academic performance.',
    icon: <Star className="text-rose-500" size={24} />,
    color: 'from-rose-500/10 to-red-500/10 hover:border-rose-500/30',
    tag: 'Academic excellence',
  },
  {
    id: 5,
    title: 'Main Coordinator – Branch Fest',
    desc: 'Spearheaded organization, resource scheduling, and tech event planning for the Branch Technical Festival.',
    icon: <Users className="text-teal-500" size={24} />,
    color: 'from-teal-500/10 to-emerald-500/10 hover:border-teal-500/30',
    tag: 'Leadership',
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 px-6 md:px-12 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mb-3">
            Major Milestones
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto font-sans">
            A track record of competitive coding hackathons, academic excellence achievements, and organizational leadership roles.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`p-8 rounded-3xl glass-card border border-slate-100 dark:border-slate-800/10 hover:scale-[1.02] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full bg-gradient-to-br ${ach.color}`}
            >
              <div>
                {/* Tag & Icon */}
                <div className="flex justify-between items-center mb-6">
                  <span className="px-3 py-1 bg-white/70 dark:bg-slate-950/70 border border-slate-200/40 dark:border-slate-800/40 rounded-full text-[11px] font-bold uppercase tracking-wider text-slate-555 dark:text-slate-400 font-sans shadow-sm">
                    {ach.tag}
                  </span>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800/10">
                    {ach.icon}
                  </div>
                </div>

                <h3 className="text-lg font-bold font-heading text-slate-800 dark:text-white mb-3 leading-snug">
                  {ach.title}
                </h3>
              </div>

              <p className="text-slate-550 dark:text-slate-400 text-sm font-sans leading-relaxed mt-2">
                {ach.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
