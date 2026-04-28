'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart, FaCode, FaRocket } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="relative z-10 mt-20 border-t"
      style={{ borderColor: 'var(--border)', background: 'rgba(13, 15, 20, 0.95)', backdropFilter: 'blur(12px)' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold glow-green" style={{ background: 'var(--green)', color: 'var(--bg)' }}>
                JS
              </div>
              <div>
                <h3 className="text-xl font-bold">
                  interview<span style={{ color: 'var(--green)' }}>.prep</span>
                </h3>
                <p className="text-xs" style={{ color: 'var(--text3)' }}>Master JavaScript, Ace Interviews</p>
              </div>
            </motion.div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text2)', maxWidth: '400px' }}>
              A comprehensive, interactive platform to master JavaScript concepts with real-world examples, practice tasks, and 100+ interview questions.
            </p>
            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text3)' }}>
              <span>Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <FaHeart color="var(--red)" />
              </motion.div>
              <span>by developers, for developers</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--green)' }}>
              <FaCode /> Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {['All Topics', 'Questions', 'Practice Tasks', 'Progress Tracker'].map((link, i) => (
                <motion.li
                  key={link}
                  whileHover={{ x: 5, color: 'var(--green)' }}
                  style={{ color: 'var(--text2)', cursor: 'pointer' }}
                >
                  → {link}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--blue)' }}>
              <FaRocket /> Resources
            </h4>
            <ul className="space-y-2 text-sm">
              {['MDN Docs', 'JavaScript.info', 'React Docs', 'Node.js Docs'].map((link, i) => (
                <motion.li
                  key={link}
                  whileHover={{ x: 5, color: 'var(--blue)' }}
                  style={{ color: 'var(--text2)', cursor: 'pointer' }}
                >
                  → {link}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: 'linear-gradient(90deg, transparent, var(--border), transparent)' }} />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm" style={{ color: 'var(--text3)' }}>
            © {currentYear} JS Interview Prep. All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: FaGithub, color: 'var(--text)', label: 'GitHub' },
              { icon: FaLinkedin, color: 'var(--blue)', label: 'LinkedIn' },
              { icon: FaTwitter, color: 'var(--teal)', label: 'Twitter' }
            ].map(({ icon: Icon, color, label }) => (
              <motion.a
                key={label}
                href="#"
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-lg flex items-center justify-center border transition-all"
                style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
                aria-label={label}
              >
                <Icon size={18} color={color} />
              </motion.a>
            ))}
          </div>

          {/* Stats Badge */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--green)' }} />
            <span className="text-xs" style={{ color: 'var(--text3)' }}>
              <strong style={{ color: 'var(--green)' }}>50</strong> Topics • <strong style={{ color: 'var(--purple)' }}>102</strong> Questions
            </span>
          </motion.div>
        </div>
      </div>

      {/* Animated bottom border */}
      <motion.div
        className="h-1"
        style={{
          background: 'linear-gradient(90deg, var(--green), var(--blue), var(--purple), var(--teal), var(--green))',
          backgroundSize: '200% 100%'
        }}
        animate={{
          backgroundPosition: ['0% 0%', '200% 0%']
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
    </motion.footer>
  );
}
