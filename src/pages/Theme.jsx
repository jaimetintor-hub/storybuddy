import { useState, useEffect } from 'react';
import { useProjects } from '../context/ProjectContext';
import './Pages.css';

const Theme = () => {
  const { currentProject, updateNestedField } = useProjects();
  const [theme, setTheme] = useState({
    question: '',
    beliefTested: '',
    learnedTooLate: '',
    antagonistTruth: ''
  });

  useEffect(() => {
    if (currentProject) {
      setTheme(currentProject.theme || {
        question: '', beliefTested: '', learnedTooLate: '', antagonistTruth: ''
      });
    }
  }, [currentProject]);

  if (!currentProject) {
    return <div className="page"><p>Please select a project first.</p></div>;
  }

  const handleChange = (field, value) => {
    setTheme(prev => ({ ...prev, [field]: value }));
    updateNestedField('theme', field, value);
  };

  const hasTheme = theme.question || theme.beliefTested || theme.learnedTooLate || theme.antagonistTruth;

  return (
    <div className="page theme-page">
      <h1>Theme Engine</h1>
      <p className="section-description">
        Theme tracked as questions, not statements. These are ongoing tensions, not answers.
      </p>

      <div className="theme-questions">
        <div className="question-group">
          <label>What question is this story wrestling with?</label>
          <span className="hint">The central thematic inquiry</span>
          <textarea
            placeholder="e.g., Can ambition and integrity coexist?"
            value={theme.question}
            onChange={(e) => handleChange('question', e.target.value)}
          />
        </div>

        <div className="question-group">
          <label>What belief is being tested?</label>
          <span className="hint">A conviction the protagonist holds</span>
          <textarea
            placeholder="e.g., Hard work always pays off"
            value={theme.beliefTested}
            onChange={(e) => handleChange('beliefTested', e.target.value)}
          />
        </div>

        <div className="question-group">
          <label>What might the protagonist learn too late?</label>
          <span className="hint">The tragic realization</span>
          <textarea
            placeholder="e.g., What they sacrificed can never be recovered"
            value={theme.learnedTooLate}
            onChange={(e) => handleChange('learnedTooLate', e.target.value)}
          />
        </div>

        <div className="question-group">
          <label>What's the argument the antagonist makes that's partially true?</label>
          <span className="hint">The uncomfortable grain of truth in opposition</span>
          <textarea
            placeholder="e.g., The system is rigged, so why play fair?"
            value={theme.antagonistTruth}
            onChange={(e) => handleChange('antagonistTruth', e.target.value)}
          />
        </div>
      </div>

      {hasTheme && (
        <div className="theme-card">
          <h3>Theme Card</h3>
          <div className="theme-summary">
            {theme.question && (
              <div className="theme-item">
                <strong>Central Question:</strong>
                <p>{theme.question}</p>
              </div>
            )}
            {theme.beliefTested && (
              <div className="theme-item">
                <strong>Belief Under Test:</strong>
                <p>{theme.beliefTested}</p>
              </div>
            )}
            {theme.learnedTooLate && (
              <div className="theme-item">
                <strong>Learned Too Late:</strong>
                <p>{theme.learnedTooLate}</p>
              </div>
            )}
            {theme.antagonistTruth && (
              <div className="theme-item">
                <strong>Antagonist's Truth:</strong>
                <p>{theme.antagonistTruth}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Theme;
