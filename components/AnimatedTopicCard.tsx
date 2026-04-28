'use client';

import { motion } from 'framer-motion';
import { Topic } from '@/data/topics';
import { FaCheckCircle, FaCode, FaQuestionCircle } from 'react-icons/fa';

interface AnimatedTopicCardProps {
  topic: Topic;
  isViewed: boolean;
  questionCount: number;
  onClick: () => void;
  index: number;
}

const catColors: Record<string, { bg: string; text: string; icon: string }> = {
  core: { bg: 'var(--blue-dim)', text: 'var(--blue)', icon: '⚡' },
  async: { bg: 'var(--green-dim)', text: 'var(--green)', icon: '🔄' },
  dom: { bg: 'var(--purple-dim)', text: 'var(--purple)', icon: '🌐' },
  advanced: { bg: 'var(--yellow-dim)', text: 'var(--yellow)', icon: '🚀' },
  es6: { bg: 'var(--orange-dim)', text: 'var(--orange)', icon: '✨' }
};

export default function AnimatedTopicCard({ topic, isViewed, questionCount, onClick, index }: AnimatedTopicCardProps) {
  const colors = catColors[topic.cat] || catColors.core;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="rounded-xl p-5 border cursor-pointer relative overflow-hidden group"
      style={{
        background: 'var(--surface)',
        borderColor: isViewed ? 'var(--green)' : 'var(--border)',
        opacity: isViewed ? 0.85 : 1
      }}
    >
      {/* Animated gradient overlay on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
        style={{
          background: `linear-gradient(135deg, ${colors.text}, transparent)`
        }}
      />

      {/* Top indicator */}
      {isViewed && (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: 'var(--green)' }}
        />
      )}
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{colors.icon}</span>
            <h3 className="font-bold text-base leading-tight">{topic.name}</h3>
          </div>
          {isViewed && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <FaCheckCircle size={20} color="var(--green)" />
            </motion.div>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="text-xs px-2 py-1 rounded-full border font-medium"
            style={{ background: colors.bg, color: colors.text, borderColor: colors.text + '33' }}
          >
            {topic.cat}
          </span>
          {topic.isNew && (
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-xs px-2 py-1 rounded-full border font-medium"
              style={{ background: 'var(--teal-dim)', color: 'var(--teal)', borderColor: 'var(--teal)33' }}
            >
              NEW
            </motion.span>
          )}
        </div>

        <div className="flex items-center gap-3 mt-3 text-xs" style={{ color: 'var(--text3)' }}>
          {questionCount > 0 && (
            <div className="flex items-center gap-1">
              <FaQuestionCircle />
              <span>{questionCount}q</span>
            </div>
          )}
          {topic.codeExamples && topic.codeExamples.length > 0 && (
            <div className="flex items-center gap-1">
              <FaCode />
              <span>{topic.codeExamples.length} examples</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
