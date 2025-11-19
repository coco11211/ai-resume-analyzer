import React from 'react';
import {
  ArrowLeft,
  Download,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  Award,
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  Linkedin,
  Github,
  Hash,
  FileText,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import {
  RadialBarChart,
  RadialBar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import './Analysis.css';

interface AnalysisProps {
  data: any;
  onBack: () => void;
}

const Analysis: React.FC<AnalysisProps> = ({ data, onBack }) => {
  const handleExport = async () => {
    if (data.id) {
      await window.electronAPI.exportReport(data.id);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getCategoryIcon = (category: string) => {
    if (category === 'Excellent' || category === 'Very Good') return <Award className="category-icon" />;
    if (category === 'Good' || category === 'Fair') return <CheckCircle className="category-icon" />;
    return <AlertCircle className="category-icon" />;
  };

  const scoreData = [
    {
      name: 'Score',
      value: data.score,
      fill: getScoreColor(data.score),
    },
  ];

  const atsData = [
    {
      name: 'ATS Score',
      value: data.atsScore,
      fill: getScoreColor(data.atsScore),
    },
  ];

  const skillsData = [
    { name: 'Technical', value: data.skills.technical.length, fill: '#667eea' },
    { name: 'Soft', value: data.skills.soft.length, fill: '#764ba2' },
    { name: 'Languages', value: data.skills.languages.length, fill: '#f59e0b' },
  ];

  return (
    <div className="analysis-container fade-in">
      <div className="analysis-header">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={20} />
          Back
        </button>
        <h2 className="analysis-title">{data.fileName}</h2>
        <button className="export-button" onClick={handleExport}>
          <Download size={20} />
          Export Report
        </button>
      </div>

      {/* Overall Score Section */}
      <div className="score-section">
        <div className="score-card main-score">
          <div className="score-chart">
            <ResponsiveContainer width="100%" height={200}>
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="70%"
                outerRadius="100%"
                barSize={20}
                data={scoreData}
                startAngle={180}
                endAngle={0}
              >
                <RadialBar dataKey="value" cornerRadius={10} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="score-overlay">
              <div className="score-number" style={{ color: getScoreColor(data.score) }}>
                {data.score}
              </div>
              <div className="score-label">Overall Score</div>
            </div>
          </div>
          <div className="category-badge" style={{ backgroundColor: getScoreColor(data.score) }}>
            {getCategoryIcon(data.category)}
            {data.category}
          </div>
        </div>

        <div className="score-card ats-score">
          <h3>ATS Compatibility</h3>
          <div className="score-chart">
            <ResponsiveContainer width="100%" height={150}>
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="60%"
                outerRadius="90%"
                barSize={15}
                data={atsData}
                startAngle={180}
                endAngle={0}
              >
                <RadialBar dataKey="value" cornerRadius={10} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="score-overlay">
              <div className="score-number small" style={{ color: getScoreColor(data.atsScore) }}>
                {data.atsScore}
              </div>
            </div>
          </div>
          {data.atsIssues.length > 0 && (
            <div className="ats-issues">
              {data.atsIssues.slice(0, 3).map((issue: string, index: number) => (
                <div key={index} className="issue-item">
                  <AlertCircle size={16} />
                  {issue}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="score-card stats-card">
          <h3>Document Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <FileText size={24} color="#667eea" />
              <div className="stat-value">{data.statistics.wordCount}</div>
              <div className="stat-label">Words</div>
            </div>
            <div className="stat-item">
              <Hash size={24} color="#764ba2" />
              <div className="stat-value">{data.statistics.sentenceCount}</div>
              <div className="stat-label">Sentences</div>
            </div>
            <div className="stat-item">
              <FileText size={24} color="#f59e0b" />
              <div className="stat-value">{data.readability.score}</div>
              <div className="stat-label">{data.readability.level}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="content-section">
        <h3 className="section-title">Skills Analysis</h3>
        <div className="skills-container">
          <div className="skills-chart">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={skillsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {skillsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="skills-lists">
            <div className="skill-category">
              <h4>Technical Skills ({data.skills.technical.length})</h4>
              <div className="skill-tags">
                {data.skills.technical.slice(0, 15).map((skill: string) => (
                  <span key={skill} className="skill-tag technical">
                    {skill}
                  </span>
                ))}
                {data.skills.technical.length > 15 && (
                  <span className="skill-tag more">+{data.skills.technical.length - 15} more</span>
                )}
              </div>
            </div>
            <div className="skill-category">
              <h4>Soft Skills ({data.skills.soft.length})</h4>
              <div className="skill-tags">
                {data.skills.soft.slice(0, 10).map((skill: string) => (
                  <span key={skill} className="skill-tag soft">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h4>Programming Languages ({data.skills.languages.length})</h4>
              <div className="skill-tags">
                {data.skills.languages.map((lang: string) => (
                  <span key={lang} className="skill-tag language">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience & Education */}
      <div className="two-column-section">
        <div className="content-card">
          <h3 className="section-title">
            <Briefcase size={24} />
            Experience
          </h3>
          <div className="experience-content">
            <div className="experience-years">
              <span className="years-number">{data.experience.years}</span>
              <span className="years-label">Years</span>
            </div>
            {data.experience.roles.length > 0 && (
              <div className="roles-list">
                <h4>Roles Found:</h4>
                <ul>
                  {data.experience.roles.map((role: string, index: number) => (
                    <li key={index}>{role}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="content-card">
          <h3 className="section-title">
            <GraduationCap size={24} />
            Education
          </h3>
          <div className="education-content">
            {data.education.degrees.length > 0 && (
              <div className="degrees-list">
                <h4>Degrees:</h4>
                <ul>
                  {data.education.degrees.map((degree: string, index: number) => (
                    <li key={index}>{degree}</li>
                  ))}
                </ul>
              </div>
            )}
            {data.education.institutions.length > 0 && (
              <div className="institutions-list">
                <h4>Institutions:</h4>
                <ul>
                  {data.education.institutions.map((inst: string, index: number) => (
                    <li key={index}>{inst}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact Information */}
      {Object.keys(data.contact).length > 0 && (
        <div className="content-section">
          <h3 className="section-title">Contact Information</h3>
          <div className="contact-grid">
            {data.contact.email && (
              <div className="contact-item">
                <Mail size={20} />
                <span>{data.contact.email}</span>
              </div>
            )}
            {data.contact.phone && (
              <div className="contact-item">
                <Phone size={20} />
                <span>{data.contact.phone}</span>
              </div>
            )}
            {data.contact.linkedin && (
              <div className="contact-item">
                <Linkedin size={20} />
                <span>{data.contact.linkedin}</span>
              </div>
            )}
            {data.contact.github && (
              <div className="contact-item">
                <Github size={20} />
                <span>{data.contact.github}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Feedback Section */}
      <div className="feedback-section">
        <div className="feedback-card strengths">
          <h3 className="section-title">
            <TrendingUp size={24} />
            Strengths
          </h3>
          <ul>
            {data.strengths.map((strength: string, index: number) => (
              <li key={index}>
                <CheckCircle size={18} />
                {strength}
              </li>
            ))}
          </ul>
        </div>

        <div className="feedback-card weaknesses">
          <h3 className="section-title">
            <TrendingDown size={24} />
            Areas to Improve
          </h3>
          <ul>
            {data.weaknesses.map((weakness: string, index: number) => (
              <li key={index}>
                <AlertCircle size={18} />
                {weakness}
              </li>
            ))}
          </ul>
        </div>

        <div className="feedback-card suggestions">
          <h3 className="section-title">
            <Lightbulb size={24} />
            Suggestions
          </h3>
          <ul>
            {data.suggestions.map((suggestion: string, index: number) => (
              <li key={index}>
                <Lightbulb size={18} />
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Keywords */}
      <div className="content-section">
        <h3 className="section-title">Top Keywords</h3>
        <div className="keywords-container">
          {data.keywords.slice(0, 20).map((kw: any) => (
            <div key={kw.word} className="keyword-item">
              <span className="keyword-word">{kw.word}</span>
              <span className="keyword-count">{kw.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analysis;
