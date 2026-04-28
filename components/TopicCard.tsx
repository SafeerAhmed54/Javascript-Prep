import { Topic } from '@/data/topics';

interface TopicCardProps {
  topic: Topic;
  isViewed: boolean;
  questionCount: number;
  onClick: () => void;
}

const catColors: Record<string, { bg: string; text: string }> = {
  core: { bg: 'var(--blue-dim)', text: 'var(--blue)' },
  async: { bg: 'var(--green-dim)', text: 'var(--green)' },
  dom: { bg: 'var(--purple-dim)', text: 'var(--purple)' },
  advanced: { bg: 'var(--yellow-dim)', text: 'var(--yellow)' },
  es6: { bg: 'var(--orange-dim)', text: 'var(--orange)' }
};

export default function TopicCard({ topic, isViewed, questionCount, onClick }: TopicCardProps) {
  const colors = catColors[topic.cat] || catColors.core;

  return (
    <div
      onClick={onClick}
      className="rounded-xl p-4 border cursor-pointer transition-all hover:scale-[1.02] relative overflow-hidden"
      style={{
        background: 'var(--surface)',
        borderColor: isViewed ? 'var(--green)' : 'var(--border)',
        opacity: isViewed ? 0.7 : 1
      }}
    >
      {isViewed && (
        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'var(--green)' }}></div>
      )}
      
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-sm leading-tight">{topic.name}</h3>
        {isViewed && (
          <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{ background: 'var(--green)', color: 'var(--bg)' }}>
            ✓
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span
          className="text-xs px-2 py-1 rounded-full border"
          style={{ background: colors.bg, color: colors.text, borderColor: colors.text + '33' }}
        >
          {topic.cat}
        </span>
        {topic.isNew && (
          <span
            className="text-xs px-2 py-1 rounded-full border"
            style={{ background: 'var(--teal-dim)', color: 'var(--teal)', borderColor: 'var(--teal)33' }}
          >
            new
          </span>
        )}
        {questionCount > 0 && (
          <span className="ml-auto text-xs" style={{ color: 'var(--text3)' }}>
            {questionCount}q
          </span>
        )}
      </div>
    </div>
  );
}
