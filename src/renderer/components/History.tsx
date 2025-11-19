import React, { useEffect, useState } from 'react';
import { Clock, Eye, Trash2, FileText, Loader } from 'lucide-react';
import { format } from 'date-fns';
import './History.css';

interface HistoryProps {
  onViewAnalysis: (data: any) => void;
  onBack: () => void;
}

const History: React.FC<HistoryProps> = ({ onViewAnalysis, onBack }) => {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const result = await window.electronAPI.getHistory();
      if (result.success) {
        setHistory(result.data);
      } else {
        setError(result.error || 'Failed to load history');
      }
    } catch (err) {
      setError('An error occurred while loading history');
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (id: number) => {
    try {
      const result = await window.electronAPI.getAnalysis(id);
      if (result.success) {
        onViewAnalysis(result.data);
      }
    } catch (err) {
      setError('Failed to load analysis');
    }
  };

  const handleDelete = async (id: number, event: React.MouseEvent) => {
    event.stopPropagation();

    if (window.confirm('Are you sure you want to delete this analysis?')) {
      try {
        const result = await window.electronAPI.deleteAnalysis(id);
        if (result.success) {
          setHistory(history.filter(item => item.id !== id));
        }
      } catch (err) {
        setError('Failed to delete analysis');
      }
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getCategoryColor = (category: string) => {
    if (category === 'Excellent' || category === 'Very Good') return 'excellent';
    if (category === 'Good' || category === 'Fair') return 'good';
    return 'poor';
  };

  if (loading) {
    return (
      <div className="history-container fade-in">
        <div className="loading-state">
          <Loader className="spinner" size={48} />
          <p>Loading history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="history-container fade-in">
        <div className="error-state">
          <p>{error}</p>
          <button className="retry-button" onClick={loadHistory}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="history-container fade-in">
      <div className="history-header">
        <h2 className="history-title">
          <Clock size={28} />
          Analysis History
        </h2>
        <p className="history-subtitle">
          View and manage your previous resume analyses
        </p>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <FileText size={64} />
          <h3>No analyses yet</h3>
          <p>Your resume analysis history will appear here</p>
          <button className="start-button" onClick={onBack}>
            Analyze a Resume
          </button>
        </div>
      ) : (
        <div className="history-grid">
          {history.map((item) => {
            const data = typeof item.analysisData === 'string'
              ? JSON.parse(item.analysisData)
              : item.analysisData;

            return (
              <div
                key={item.id}
                className="history-card"
                onClick={() => handleView(item.id)}
              >
                <div className="card-header">
                  <div className="file-info">
                    <FileText size={24} />
                    <div>
                      <h4 className="file-name">{item.fileName}</h4>
                      <p className="file-date">
                        {format(new Date(item.analyzedAt), 'MMM dd, yyyy - HH:mm')}
                      </p>
                    </div>
                  </div>
                  <button
                    className="delete-button"
                    onClick={(e) => handleDelete(item.id, e)}
                    aria-label="Delete analysis"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="card-body">
                  <div className="score-display">
                    <div
                      className="score-circle"
                      style={{ borderColor: getScoreColor(item.score) }}
                    >
                      <span
                        className="score-value"
                        style={{ color: getScoreColor(item.score) }}
                      >
                        {item.score}
                      </span>
                    </div>
                    <div className="score-info">
                      <p className="score-label">Overall Score</p>
                      <span className={`category-label ${getCategoryColor(item.category)}`}>
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="card-stats">
                    <div className="stat">
                      <span className="stat-label">Technical Skills</span>
                      <span className="stat-value">{data.skills?.technical?.length || 0}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Experience</span>
                      <span className="stat-value">{data.experience?.years || 0} yrs</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">ATS Score</span>
                      <span className="stat-value">{data.atsScore || 0}</span>
                    </div>
                  </div>
                </div>

                <div className="card-footer">
                  <button className="view-button">
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default History;
