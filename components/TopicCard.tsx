
import React from 'react';
import { Topic } from '../types';

interface TopicCardProps {
  topic: Topic;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800 border-green-200',
    Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Hard: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-slate-800">{topic.topic_name}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${difficultyColors[topic.difficulty] || difficultyColors.Medium}`}>
          {topic.difficulty}
        </span>
      </div>

      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Exam Importance</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <div
                key={star}
                className={`w-4 h-4 rounded-full ${
                  star <= topic.importance_score ? 'bg-indigo-500' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-600">Subtopics:</p>
        <div className="flex flex-wrap gap-2">
          {topic.subtopics.map((sub, idx) => (
            <span
              key={idx}
              className="bg-slate-50 text-slate-700 text-xs px-2 py-1 rounded border border-slate-100"
            >
              {sub}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
