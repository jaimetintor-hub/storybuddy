import { useState, useEffect } from 'react';
import { useProjects } from '../context/ProjectContext';
import { generateId } from '../utils/storage';
import './Pages.css';

const loglineTypes = [
  { key: 'commercial', label: 'Commercial', hint: 'The sellable hook — what makes someone want to watch?' },
  { key: 'emotional', label: 'Emotional', hint: 'The feeling it evokes — what will the audience experience?' },
  { key: 'thematic', label: 'Thematic', hint: 'What it\'s really about — the deeper meaning' },
  { key: 'festival', label: 'Festival', hint: 'Artful and intriguing — for submission or awards consideration' }
];

const Loglines = () => {
  const { currentProject, updateProjectField } = useProjects();
  const [loglines, setLoglines] = useState({
    commercial: [],
    emotional: [],
    thematic: [],
    festival: []
  });
  const [activeType, setActiveType] = useState('commercial');

  useEffect(() => {
    if (currentProject) {
      setLoglines(currentProject.loglines || {
        commercial: [], emotional: [], thematic: [], festival: []
      });
    }
  }, [currentProject]);

  if (!currentProject) {
    return <div className="page"><p>Please select a project first.</p></div>;
  }

  const { kernel } = currentProject;
  const hasKernel = kernel.protagonist && kernel.desire && kernel.obstacle;

  const saveLoglines = (updated) => {
    setLoglines(updated);
    updateProjectField('loglines', updated);
  };

  const addLogline = (type) => {
    const newLogline = {
      id: generateId(),
      text: '',
      created: new Date().toISOString().split('T')[0],
      starred: false
    };
    const updated = {
      ...loglines,
      [type]: [...loglines[type], newLogline]
    };
    saveLoglines(updated);
  };

  const updateLogline = (type, id, field, value) => {
    const updated = {
      ...loglines,
      [type]: loglines[type].map(l => l.id === id ? { ...l, [field]: value } : l)
    };
    saveLoglines(updated);
  };

  const deleteLogline = (type, id) => {
    const updated = {
      ...loglines,
      [type]: loglines[type].filter(l => l.id !== id)
    };
    saveLoglines(updated);
  };

  const toggleStar = (type, id) => {
    const logline = loglines[type].find(l => l.id === id);
    updateLogline(type, id, 'starred', !logline.starred);
  };

  const currentType = loglineTypes.find(t => t.key === activeType);
  const currentLoglines = loglines[activeType] || [];

  return (
    <div className="page loglines-page">
      <h1>Logline Studio</h1>
      <p className="section-description">
        Craft different versions of your logline for different purposes.
      </p>

      {!hasKernel && (
        <div className="warning-card">
          <p>Complete your kernel (Spark & Kernel page) first to get the most out of the Logline Studio.</p>
        </div>
      )}

      {hasKernel && (
        <div className="kernel-reminder">
          <strong>Your kernel:</strong> {kernel.protagonist} wants {kernel.desire}, but {kernel.obstacle}.
        </div>
      )}

      <div className="logline-tabs">
        {loglineTypes.map(type => (
          <button
            key={type.key}
            className={activeType === type.key ? 'active' : ''}
            onClick={() => setActiveType(type.key)}
          >
            {type.label}
            {loglines[type.key]?.length > 0 && (
              <span className="count">({loglines[type.key].length})</span>
            )}
          </button>
        ))}
      </div>

      <div className="logline-workspace">
        <div className="workspace-header">
          <div>
            <h2>{currentType.label} Loglines</h2>
            <p className="hint">{currentType.hint}</p>
          </div>
          <button className="secondary-btn" onClick={() => addLogline(activeType)}>
            + New Version
          </button>
        </div>

        <div className="loglines-list">
          {currentLoglines.map((logline, index) => (
            <div key={logline.id} className={`logline-card ${logline.starred ? 'starred' : ''}`}>
              <div className="logline-header">
                <span className="logline-version">v{index + 1}</span>
                <span className="logline-date">{logline.created}</span>
                <button
                  className={`star-btn ${logline.starred ? 'active' : ''}`}
                  onClick={() => toggleStar(activeType, logline.id)}
                  title={logline.starred ? 'Unstar' : 'Star as favorite'}
                >
                  {logline.starred ? '★' : '☆'}
                </button>
                <button className="remove-btn" onClick={() => deleteLogline(activeType, logline.id)}>×</button>
              </div>
              <textarea
                className="logline-text"
                placeholder="Write your logline..."
                value={logline.text}
                onChange={(e) => updateLogline(activeType, logline.id, 'text', e.target.value)}
              />
            </div>
          ))}

          {currentLoglines.length === 0 && (
            <div className="empty-state">
              <p>No {currentType.label.toLowerCase()} loglines yet.</p>
              <p>Click "New Version" to start writing.</p>
            </div>
          )}
        </div>
      </div>

      {Object.values(loglines).some(arr => arr.some(l => l.starred)) && (
        <div className="starred-section">
          <h3>Starred Loglines</h3>
          <div className="starred-list">
            {loglineTypes.map(type => (
              loglines[type.key]?.filter(l => l.starred).map(logline => (
                <div key={logline.id} className="starred-logline">
                  <span className="starred-type">{type.label}:</span>
                  <p>{logline.text}</p>
                </div>
              ))
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Loglines;
