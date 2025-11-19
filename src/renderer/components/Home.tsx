import React, { useState } from 'react';
import { Upload, FileText, Loader } from 'lucide-react';
import './Home.css';

interface HomeProps {
  onAnalysisComplete: (data: any) => void;
}

const Home: React.FC<HomeProps> = ({ onAnalysisComplete }) => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = async () => {
    try {
      const result = await window.electronAPI.selectFile();
      if (result.success && result.filePath) {
        setSelectedFile(result.filePath);
        setError(null);
      }
    } catch (err) {
      setError('Failed to select file');
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await window.electronAPI.analyzeResume(selectedFile);
      if (result.success) {
        onAnalysisComplete(result.data);
      } else {
        setError(result.error || 'Analysis failed');
      }
    } catch (err) {
      setError('An error occurred during analysis');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      const ext = file.name.split('.').pop()?.toLowerCase();

      if (['pdf', 'docx', 'doc', 'txt'].includes(ext || '')) {
        setSelectedFile(file.path);
        setError(null);
      } else {
        setError('Please select a valid document (PDF, DOCX, DOC, or TXT)');
      }
    }
  };

  return (
    <div className="home-container fade-in">
      <div className="hero-section">
        <h2 className="hero-title">Analyze Your Resume with AI</h2>
        <p className="hero-subtitle">
          Get instant feedback on your resume with our advanced AI-powered analysis.
          Improve your chances of landing your dream job!
        </p>
      </div>

      <div
        className={`upload-card ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="upload-content">
          {!selectedFile ? (
            <>
              <Upload className="upload-icon" size={64} />
              <h3 className="upload-title">Select or Drop Your Resume</h3>
              <p className="upload-description">
                Supports PDF, DOCX, DOC, and TXT files
              </p>
              <button className="select-button" onClick={handleFileSelect}>
                <FileText size={20} />
                Choose File
              </button>
            </>
          ) : (
            <>
              <FileText className="file-icon" size={64} />
              <h3 className="file-name">
                {selectedFile.split(/[/\\]/).pop()}
              </h3>
              <p className="file-path">{selectedFile}</p>
              <div className="action-buttons">
                <button
                  className="analyze-button"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader className="spinner-icon" size={20} />
                      Analyzing...
                    </>
                  ) : (
                    'Analyze Resume'
                  )}
                </button>
                <button className="change-button" onClick={handleFileSelect}>
                  Change File
                </button>
              </div>
            </>
          )}
        </div>

        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}
      </div>

      <div className="features-section">
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h4>Comprehensive Scoring</h4>
          <p>Get detailed scores on skills, experience, education, and more</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🤖</div>
          <h4>AI-Powered Analysis</h4>
          <p>Advanced NLP algorithms analyze your resume content</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✨</div>
          <h4>ATS Optimization</h4>
          <p>Ensure your resume passes Applicant Tracking Systems</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💡</div>
          <h4>Smart Suggestions</h4>
          <p>Receive actionable recommendations to improve your resume</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
