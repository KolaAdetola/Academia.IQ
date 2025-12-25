
import React from 'react';
import { AnalysisResult } from '../types';
import { TopicCard } from './TopicCard';

interface AnalysisDashboardProps {
  result: AnalysisResult | null;
  isLoading: boolean;
}

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result, isLoading }) => {
  if (isLoading) {
    return (
      <div className="w-full py-12 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-500 font-medium animate-pulse">Deconstructing your materials...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="w-full py-20 flex flex-col items-center justify-center bg-white rounded-2xl border-2 border-dashed border-slate-200">
        <svg className="w-16 h-16 text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="text-slate-400 text-lg">Analysis results will appear here</p>
      </div>
    );
  }

  const stats = {
    total: result.topics.length,
    hard: result.topics.filter(t => t.difficulty === 'Hard').length,
    highImportance: result.topics.filter(t => t.importance_score >= 4).length
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl">
          <p className="text-indigo-600 text-sm font-bold uppercase">Main Topics</p>
          <p className="text-3xl font-extrabold text-indigo-900">{stats.total}</p>
        </div>
        <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
          <p className="text-red-600 text-sm font-bold uppercase">Challenging Areas</p>
          <p className="text-3xl font-extrabold text-red-900">{stats.hard}</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
          <p className="text-emerald-600 text-sm font-bold uppercase">High-Yield Points</p>
          <p className="text-3xl font-extrabold text-emerald-900">{stats.highImportance}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {result.topics.map((topic, index) => (
          <TopicCard key={index} topic={topic} />
        ))}
      </div>
    </div>
  );
};
