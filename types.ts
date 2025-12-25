
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Topic {
  topic_name: string;
  subtopics: string[];
  difficulty: Difficulty;
  importance_score: number;
}

export interface AnalysisResult {
  topics: Topic[];
}

export interface AnalysisHistory {
  id: string;
  timestamp: number;
  contentSnippet: string;
  result: AnalysisResult;
}
