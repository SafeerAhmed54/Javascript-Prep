'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TOPICS } from '@/data/topics';
import { QUESTIONS } from '@/data/questions';
import AnimatedTopicCard from '@/components/AnimatedTopicCard';
import TopicDetail from '@/components/TopicDetail';
import ProgressChart from '@/components/ProgressChart';
import CelebrationEffect from '@/components/CelebrationEffect';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FaSearch, FaFilter, FaTrophy } from 'react-icons/fa';

export default function Home() {
  const [viewedTopics, setViewedTopics] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('viewed_topics');
    if (saved) setViewedTopics(JSON.parse(saved));
  }, []);

  const saveViewed = (topics: string[]) => {
    setViewedTopics(topics);
    localStorage.setItem('viewed_topics', JSON.stringify(topics));
  };

  const markAsViewed = (id: string) => {
    if (!viewedTopics.includes(id)) {
      const newViewed = [...viewedTopics, id];
      saveViewed(newViewed);
      
      // Celebrate milestones
      if (newViewed.length === 10 || newViewed.length === 25 || newViewed.length === TOPICS.length) {
        setShowCelebration(true);
      }
    }
  };

  const filteredTopics = TOPICS.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter = activeFilter === 'all' || t.cat === activeFilter;
    return matchSearch && matchFilter;
  });

  const stats = {
    total: TOPICS.length,
    viewed: viewedTopics.length,
    progress: Math.round((viewedTopics.length / TOPICS.length) * 100),
    questions: Object.values(QUESTIONS).flat().length
  };

  if (selectedTopic) {
    const topic = TOPICS.find(t => t.id === selectedTopic);
    if (topic) {
      return (
        <TopicDetail
          topic={topic}
          questions={QUESTIONS[topic.id] || []}
          onBack={() => setSelectedTopic(null)}
          isViewed={viewedTopics.includes(topic.id)}
        />
      );
    }
  }

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <CelebrationEffect 
        trigger={showCelebration} 
        message={stats.viewed === TOPICS.length ? '🏆 All Topics Completed!' : `🎉 ${stats.viewed} Topics Completed!`}
      />

      {/* Header */}
      <Header stats={stats} />

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-2 text-xs tracking-widest flex items-center gap-2" style={{ color: 'var(--green)' }}>
            <motion.div
              animate={{ width: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="h-px"
              style={{ background: 'var(--green)' }}
            />
            JAVASCRIPT INTERVIEW PREPARATION
          </div>
          <h2 className="text-5xl font-bold mb-4">
            Master JS.<br />
            <span style={{ color: 'var(--green)' }}>Ace the interview.</span>
          </h2>
          <p className="text-sm mb-6" style={{ color: 'var(--text2)', maxWidth: '520px' }}>
            {stats.total} core topics. {stats.questions}+ interview Q&As. Track your progress, drill the concepts, and walk in confident.
          </p>
        </motion.div>

        {/* Stats with Chart */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 flex items-center justify-center rounded-xl p-6 border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <ProgressChart viewed={stats.viewed} total={stats.total} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-xl p-4 border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="text-xs mb-2" style={{ color: 'var(--text3)' }}>VIEWED</div>
            <div className="text-3xl font-bold" style={{ color: 'var(--blue)' }}>{stats.viewed}</div>
            <div className="text-xs mt-2" style={{ color: 'var(--text3)' }}>topics completed</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-xl p-4 border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="text-xs mb-2" style={{ color: 'var(--text3)' }}>REMAINING</div>
            <div className="text-3xl font-bold" style={{ color: 'var(--yellow)' }}>{stats.total - stats.viewed}</div>
            <div className="text-xs mt-2" style={{ color: 'var(--text3)' }}>to master</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-xl p-4 border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="text-xs mb-2" style={{ color: 'var(--text3)' }}>QUESTIONS</div>
            <div className="text-3xl font-bold" style={{ color: 'var(--purple)' }}>{stats.questions}</div>
            <div className="text-xs mt-2" style={{ color: 'var(--text3)' }}>practice Q&As</div>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex gap-3 mb-6"
        >
          <div className="flex-1 relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2" style={{ color: 'var(--text3)' }} />
            <input
              type="text"
              placeholder="Search topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border text-sm outline-none transition-all focus:border-green-500"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
            />
          </div>
          <div className="relative">
            <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2" style={{ color: 'var(--text3)' }} />
            <select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
              className="pl-12 pr-8 py-3 rounded-lg border text-sm outline-none cursor-pointer transition-all focus:border-green-500"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
            >
              <option value="all">All Categories</option>
              <option value="core">⚡ Core JS</option>
              <option value="async">🔄 Async</option>
              <option value="dom">🌐 DOM / Browser</option>
              <option value="advanced">🚀 Advanced</option>
              <option value="es6">✨ ES6+</option>
            </select>
          </div>
        </motion.div>

        {/* Topics Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-xs mb-3 flex items-center justify-between"
          style={{ color: 'var(--text3)' }}
        >
          <span>Showing {filteredTopics.length} of {TOPICS.length} topics</span>
          {stats.viewed === TOPICS.length && (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="flex items-center gap-2 px-3 py-1 rounded-full"
              style={{ background: 'var(--green-dim)', color: 'var(--green)' }}
            >
              <FaTrophy /> All Complete!
            </motion.div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filteredTopics.map((topic, index) => (
            <AnimatedTopicCard
              key={topic.id}
              topic={topic}
              isViewed={viewedTopics.includes(topic.id)}
              questionCount={QUESTIONS[topic.id]?.length || 0}
              onClick={() => {
                setSelectedTopic(topic.id);
                markAsViewed(topic.id);
              }}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
