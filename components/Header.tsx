'use client';
import { motion } from 'framer-motion';
import { FaFire, FaChartLine, FaQuestionCircle } from 'react-icons/fa';

interface HeaderProps {
  stats: {
    viewed: number;
    total: number;
    questions: number;
  };
}

export default function Header({ stats }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
      className="sticky top-0 z-50 border-b"
      style={{ 
        borderColor: 'var(--border)', 
        background: 'rgba(13, 15, 20, 0.95)', 
        backdropFilter: 'blur(12px)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <motion.div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold relative overflow-hidden"
              style={{ background: 'var(--green)', color: 'var(--bg)' }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent)' }}
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
              <img src={"/logo.png"} className="relative z-10" />
            </motion.div>
            <div>
              <h1 className="text-xl font-bold leading-tight">
                interview<span style={{ color: 'var(--green)' }}>.prep</span>
              </h1>
              <p className="text-xs" style={{ color: 'var(--text3)' }}>Master JavaScript Concepts</p>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="hidden md:flex items-center gap-4">
            {/* Viewed Topics */}
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center gap-3 px-4 py-2 rounded-lg border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <FaFire size={18} color="var(--green)" />
              </motion.div>
              <div>
                <div className="text-xs" style={{ color: 'var(--text3)' }}>Completed</div>
                <div className="text-lg font-bold" style={{ color: 'var(--green)' }}>
                  {stats.viewed}
                </div>
              </div>
            </motion.div>

            {/* Progress */}
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center gap-3 px-4 py-2 rounded-lg border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <FaChartLine size={18} color="var(--blue)" />
              <div>
                <div className="text-xs" style={{ color: 'var(--text3)' }}>Progress</div>
                <div className="text-lg font-bold" style={{ color: 'var(--blue)' }}>
                  {Math.round((stats.viewed / stats.total) * 100)}%
                </div>
              </div>
            </motion.div>

            {/* Questions */}
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center gap-3 px-4 py-2 rounded-lg border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <FaQuestionCircle size={18} color="var(--purple)" />
              <div>
                <div className="text-xs" style={{ color: 'var(--text3)' }}>Questions</div>
                <div className="text-lg font-bold" style={{ color: 'var(--purple)' }}>
                  {stats.questions}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mobile Stats */}
          <div className="flex md:hidden items-center gap-3 text-sm">
            <div className="flex items-center gap-1">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--green)' }}
              />
              <span style={{ color: 'var(--text3)' }}>
                <strong style={{ color: 'var(--green)' }}>{stats.viewed}</strong>/{stats.total}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Animated progress bar */}
      <motion.div
        className="h-1"
        style={{ background: 'var(--border)' }}
      >
        <motion.div
          className="h-full"
          style={{ 
            background: 'linear-gradient(90deg, var(--green), var(--teal))',
            width: `${(stats.viewed / stats.total) * 100}%`
          }}
          initial={{ width: 0 }}
          animate={{ width: `${(stats.viewed / stats.total) * 100}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </motion.div>
    </motion.header>
  );
}
