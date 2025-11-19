import React, { useState } from 'react';
import Home from './components/Home';
import Analysis from './components/Analysis';
import History from './components/History';
import './styles/App.css';

type View = 'home' | 'analysis' | 'history';

interface AnalysisData {
  id?: number;
  fileName: string;
  filePath: string;
  score: number;
  category: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  skills: {
    technical: string[];
    soft: string[];
    languages: string[];
  };
  experience: {
    years: number;
    roles: string[];
  };
  education: {
    degrees: string[];
    institutions: string[];
  };
  contact: {
    email?: string;
    phone?: string;
    linkedin?: string;
    github?: string;
  };
  keywords: {
    word: string;
    count: number;
  }[];
  statistics: {
    wordCount: number;
    sentenceCount: number;
    paragraphCount: number;
  };
  readability: {
    score: number;
    level: string;
  };
  atsScore: number;
  atsIssues: string[];
}

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);

  const handleAnalysisComplete = (data: AnalysisData) => {
    setAnalysisData(data);
    setCurrentView('analysis');
  };

  const handleViewHistory = () => {
    setCurrentView('history');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setAnalysisData(null);
  };

  const handleViewAnalysis = (data: AnalysisData) => {
    setAnalysisData(data);
    setCurrentView('analysis');
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section" onClick={handleBackToHome}>
            <svg
              className="logo-icon"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <h1 className="app-title">AI Resume Analyzer</h1>
          </div>
          <nav className="nav-buttons">
            <button
              className={`nav-button ${currentView === 'home' ? 'active' : ''}`}
              onClick={handleBackToHome}
            >
              Home
            </button>
            <button
              className={`nav-button ${currentView === 'history' ? 'active' : ''}`}
              onClick={handleViewHistory}
            >
              History
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {currentView === 'home' && (
          <Home onAnalysisComplete={handleAnalysisComplete} />
        )}
        {currentView === 'analysis' && analysisData && (
          <Analysis data={analysisData} onBack={handleBackToHome} />
        )}
        {currentView === 'history' && (
          <History onViewAnalysis={handleViewAnalysis} onBack={handleBackToHome} />
        )}
      </main>

      <footer className="app-footer">
        <p>AI Resume Analyzer v1.0.0 - Powered by Natural Language Processing</p>
      </footer>
    </div>
  );
}

export default App;
