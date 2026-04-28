'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Topic } from '@/data/topics';
import { Question } from '@/data/questions';
import CodeBlock from '@/components/CodeBlock';
import Footer from '@/components/Footer';
import { FaArrowLeft, FaLightbulb, FaCode, FaTasks, FaQuestionCircle, FaEye, FaEyeSlash } from 'react-icons/fa';

interface TopicDetailProps {
  topic: Topic;
  questions: Question[];
  onBack: () => void;
  isViewed: boolean;
}

const diffColors: Record<string, { bg: string; text: string }> = {
  easy: { bg: 'var(--green-dim)', text: 'var(--green)' },
  med: { bg: 'var(--yellow-dim)', text: 'var(--yellow)' },
  hard: { bg: 'var(--red-dim)', text: 'var(--red)' },
  medium: { bg: 'var(--yellow-dim)', text: 'var(--yellow)' }
};

export default function TopicDetail({ topic, questions, onBack, isViewed }: TopicDetailProps) {
  const [openQuestions, setOpenQuestions] = useState<Set<number>>(new Set());
  const [openTasks, setOpenTasks] = useState<Set<number>>(new Set());
  const [showSolution, setShowSolution] = useState<Set<number>>(new Set());

  const toggleQuestion = (index: number) => {
    const newOpen = new Set(openQuestions);
    if (newOpen.has(index)) newOpen.delete(index);
    else newOpen.add(index);
    setOpenQuestions(newOpen);
  };

  const toggleTask = (index: number) => {
    const newOpen = new Set(openTasks);
    if (newOpen.has(index)) newOpen.delete(index);
    else newOpen.add(index);
    setOpenTasks(newOpen);
  };

  const toggleSolution = (index: number) => {
    const newShow = new Set(showSolution);
    if (newShow.has(index)) newShow.delete(index);
    else newShow.add(index);
    setShowSolution(newShow);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative z-10 min-h-screen"
    >
      <motion.header
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 border-b"
        style={{ borderColor: 'var(--border)', background: 'rgba(13, 15, 20, 0.95)', backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-4xl mx-auto px-6 py-4">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border text-sm"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
          >
            <FaArrowLeft /> Back to Topics
          </motion.button>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-4xl font-bold" style={{ color: 'var(--green)' }}>{topic.name}</h1>
            {isViewed && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--green)', color: 'var(--bg)' }}>✓</motion.div>
            )}
          </div>
        </motion.div>

        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 p-6 rounded-xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--green)' }}>📚 Definition</h3>
          <p className="leading-relaxed" style={{ color: 'var(--text2)' }}>{topic.definition}</p>
        </motion.section>

        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 p-6 rounded-xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--blue)' }}><FaLightbulb /> Layman's Explanation</h3>
          <p className="leading-relaxed" style={{ color: 'var(--text2)' }}>{topic.laymanExample}</p>
        </motion.section>

        {topic.codeExamples && topic.codeExamples.length > 0 && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--orange)' }}><FaCode /> Code Examples ({topic.codeExamples.length})</h3>
            <div className="space-y-4">
              {topic.codeExamples.map((example, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border p-6" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                  <h4 className="font-semibold mb-3" style={{ color: 'var(--text)' }}>{example.title}</h4>
                  <CodeBlock code={example.code} />
                  <p className="text-sm mt-3" style={{ color: 'var(--text3)' }}>💡 {example.explanation}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 p-6 rounded-xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--purple)' }}>🌍 Real-World Use Cases</h3>
          <p className="leading-relaxed" style={{ color: 'var(--text2)' }}>{topic.realWorldUse}</p>
        </motion.section>

        {topic.tasks && topic.tasks.length > 0 && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--teal)' }}><FaTasks /> Practice Tasks ({topic.tasks.length})</h3>
            <div className="space-y-3">
              {topic.tasks.map((task, index) => {
                const isOpen = openTasks.has(index);
                const showSol = showSolution.has(index);
                const colors = diffColors[task.difficulty];
                return (
                  <div key={index} className="rounded-xl border" style={{ background: 'var(--surface)', borderColor: isOpen ? 'var(--teal)' : 'var(--border)' }}>
                    <div className="p-4 cursor-pointer" onClick={() => toggleTask(index)}>
                      <div className="flex justify-between mb-2">
                        <h4 className="font-semibold">{task.title}</h4>
                        <span className="text-xs px-2 py-1 rounded-full" style={{ background: colors.bg, color: colors.text }}>{task.difficulty}</span>
                      </div>
                    </div>
                    {isOpen && (
                      <div className="px-4 pb-4 border-t" style={{ borderColor: 'var(--border)' }}>
                        <p className="text-sm mt-4 mb-3" style={{ color: 'var(--text2)' }}>{task.description}</p>
                        {task.hint && <div className="mb-3 p-3 rounded-lg" style={{ background: 'var(--bg)', borderLeft: '3px solid var(--yellow)' }}><div className="text-xs font-semibold mb-1" style={{ color: 'var(--yellow)' }}>💡 HINT</div><p className="text-sm" style={{ color: 'var(--text3)' }}>{task.hint}</p></div>}
                        {task.solution && (
                          <div>
                            <button onClick={() => toggleSolution(index)} className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg border mb-3" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--green)' }}>
                              {showSol ? <><FaEyeSlash /> Hide</> : <><FaEye /> Show</>} Solution
                            </button>
                            {showSol && <CodeBlock code={task.solution} />}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.section>
        )}

        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--yellow)' }}><FaQuestionCircle /> Interview Questions ({questions.length})</h3>
          {questions.length === 0 ? (
            <div className="p-6 rounded-xl border text-center" style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text3)' }}>No questions yet</div>
          ) : (
            <div className="space-y-3">
              {questions.map((q, index) => {
                const isOpen = openQuestions.has(index);
                const colors = diffColors[q.diff];
                return (
                  <div key={index} onClick={() => toggleQuestion(index)} className="rounded-xl border cursor-pointer" style={{ background: 'var(--surface)', borderColor: isOpen ? 'var(--green)' : 'var(--border)' }}>
                    <div className="p-4 flex gap-4">
                      <div className="text-xs font-mono mt-1" style={{ color: 'var(--text3)' }}>{String(index + 1).padStart(2, '0')}</div>
                      <div className="flex-1">
                        <div className="font-semibold mb-2">{q.q}</div>
                        <span className="text-xs px-2 py-1 rounded-full" style={{ background: colors.bg, color: colors.text }}>{q.diff}</span>
                      </div>
                    </div>
                    {isOpen && <div className="px-4 pb-4 border-t" style={{ borderColor: 'var(--border)' }}><div className="pl-8 mt-4 whitespace-pre-wrap" style={{ color: 'var(--text2)' }}>{q.a}</div></div>}
                  </div>
                );
              })}
            </div>
          )}
        </motion.section>
      </div>

      {/* Footer */}
      <Footer />
    </motion.div>
  );
}
