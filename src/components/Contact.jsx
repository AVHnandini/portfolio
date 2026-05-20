import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, Copy, Check, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const emailVal = 'nandini@example.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailVal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setSubmitting(true);
    // Simulate API transport delay
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
      {/* Background glow orb */}
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-blue-500/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mb-3">
            Get in Touch
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto font-sans">
            Have a question, a project opportunity, or just want to connect? Send me a message directly using the form.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-5 rounded-3xl glass-card p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-blue-500 dark:text-blue-400 font-bold font-sans mb-4">
                <MessageSquare size={14} />
                <span>Let's talk</span>
              </span>
              <h3 className="text-2xl font-bold font-heading text-slate-800 dark:text-white mb-4">
                Let's Build Something Exceptional Together
              </h3>
              <p className="text-slate-550 dark:text-slate-400 text-sm leading-relaxed mb-8 font-sans">
                I am interested in B.Tech internships, backend and cloud computing engineering roles, or collaboration on scalable open-source systems. Reach out via email or connect with me on social platforms!
              </p>

              {/* Direct email card */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-850 flex items-center justify-between mb-6 shadow-inner">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 bg-blue-500/10 text-blue-500 rounded-xl">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase font-bold text-slate-400 font-sans">
                      Primary Email
                    </span>
                    <span className="block text-sm font-semibold text-slate-700 dark:text-slate-300 truncate font-mono">
                      {emailVal}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl hover:bg-slate-200/40 dark:hover:bg-slate-800/40 text-slate-500 hover:text-blue-500 transition-colors shrink-0"
                  title="Copy Email"
                >
                  {copied ? <Check size={16} className="text-green-500 animate-pulse" /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* Social handles buttons */}
            <div>
              <span className="block text-xs uppercase tracking-widest text-slate-400 font-bold font-sans mb-4">
                Other Networks
              </span>
              <div className="flex gap-4">
                <a
                  href="https://github.com/AVHnandini"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900 font-semibold text-xs font-sans transition-all duration-300"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/hema-nandini-anala-a46108289"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-650 text-white font-semibold text-xs font-sans hover:shadow-md hover:shadow-blue-500/15 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Interactive Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-7 rounded-3xl glass-card p-8 md:p-10"
          >
            <form onSubmit={handleFormSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
                  Your Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 text-slate-850 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleFormChange}
                  required
                  placeholder="johndoe@example.com"
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 text-slate-850 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
                />
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
                  Detailed Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleFormChange}
                  required
                  rows="4"
                  placeholder="Tell me about your project, idea, or role..."
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 text-slate-850 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans resize-none"
                />
              </div>

              {/* Submit Trigger Control */}
              <button
                type="submit"
                disabled={submitting || submitted}
                className={`w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold font-sans transition-all duration-300 shadow-md ${
                  submitted
                    ? 'bg-green-600 text-white shadow-green-500/10'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/20 text-white hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50'
                }`}
              >
                {submitting ? (
                  <div className="w-5 h-5 border-2 border-white/80 border-t-transparent rounded-full animate-spin" />
                ) : submitted ? (
                  <>
                    <Check size={16} />
                    <span>Message Dispatched!</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
