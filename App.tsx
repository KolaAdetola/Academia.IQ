
import React, { useState, useEffect } from 'react';
import { AnalysisResult, AnalysisHistory } from './types';
import { analyzeStudyMaterial } from './services/geminiService';
import { AnalysisDashboard } from './components/AnalysisDashboard';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisHistory[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('academia_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('academia_history', JSON.stringify(history));
  }, [history]);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    setCurrentResult(null);

    try {
      const result = await analyzeStudyMaterial(inputText);
      setCurrentResult(result);
      
      const newEntry: AnalysisHistory = {
        id: Math.random().toString(36).substring(7),
        timestamp: Date.now(),
        contentSnippet: inputText.substring(0, 100) + '...',
        result: result
      };
      setHistory(prev => [newEntry, ...prev].slice(0, 10)); // Keep last 10
    } catch (err: any) {
      setError(err.message || "Failed to analyze material. Please check your text and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadFromHistory = (item: AnalysisHistory) => {
    setCurrentResult(item.result);
    // Optional: scroll to results
    window.scrollTo({ top: document.getElementById('results-section')?.offsetTop || 0, behavior: 'smooth' });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('academia_history');
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-900">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-800">
                AcademiaIQ
              </h1>
            </div>
            <div className="hidden sm:block text-slate-500 text-sm font-medium">
              Curriculum Intelligence Platform
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          
          {/* Left Column: Input and History */}
          <div className="xl:col-span-5 space-y-8">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Study Material Analysis
              </h2>
              <p className="text-slate-500 text-sm mb-4">
                Paste your lecture notes, textbook excerpts, or revision summaries below for a complete deconstruction.
              </p>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Example: photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize foods from carbon dioxide and water..."
                className="w-full h-64 p-4 text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none"
              />
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !inputText.trim()}
                className={`w-full mt-4 py-3 rounded-xl font-bold text-white transition-all shadow-lg ${
                  isAnalyzing || !inputText.trim()
                    ? 'bg-slate-300 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-indigo-200'
                }`}
              >
                {isAnalyzing ? 'Analyzing...' : 'Generate Curriculum Report'}
              </button>
              {error && <p className="mt-4 text-sm text-red-500 bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}
            </section>

            {/* Recent History */}
            {history.length > 0 && (
              <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">Previous Analyses</h3>
                  <button onClick={clearHistory} className="text-xs text-slate-400 hover:text-red-500 transition-colors">Clear all</button>
                </div>
                <div className="space-y-3">
                  {history.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => loadFromHistory(item)}
                      className="w-full text-left p-3 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 transition-colors flex flex-col"
                    >
                      <span className="text-xs text-slate-400 mb-1">{new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span className="text-sm text-slate-700 font-medium truncate">{item.contentSnippet}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Results Dashboard */}
          <div id="results-section" className="xl:col-span-7">
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-extrabold text-slate-800">
                  {currentResult ? "Curriculum Insight" : "Waiting for Input"}
                </h2>
                {currentResult && (
                   <button 
                    onClick={() => window.print()} 
                    className="flex items-center gap-2 text-sm text-indigo-600 font-bold hover:underline"
                   >
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                     </svg>
                     Print Report
                   </button>
                )}
              </div>
              <AnalysisDashboard result={currentResult} isLoading={isAnalyzing} />
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} AcademiaIQ Curriculum Analysis. Powered by Gemini.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
