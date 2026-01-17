import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import { createNewProject } from '../utils/storage';
import { formats } from '../utils/formats';
import './Pages.css';

const NewProject = () => {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [format, setFormat] = useState('');
  const [subformat, setSubformat] = useState('');
  const { addProject } = useProjects();
  const navigate = useNavigate();

  const handleFormatSelect = (f) => {
    setFormat(f);
    setSubformat('');
    setStep(2);
  };

  const handleSubformatSelect = (sf) => {
    setSubformat(sf);
    setStep(3);
  };

  const handleCreate = () => {
    if (!title.trim()) return;
    const project = createNewProject(title.trim(), format, subformat);
    addProject(project);
    navigate('/spark');
  };

  return (
    <div className="page new-project-page">
      <h1>New Project</h1>

      {step >= 1 && (
        <div className={`step ${step === 1 ? 'active' : 'completed'}`}>
          <h2>1. Choose Your Format</h2>
          <div className="format-grid">
            {Object.entries(formats).map(([key, { label }]) => (
              <button
                key={key}
                className={`format-btn ${format === key ? 'selected' : ''}`}
                onClick={() => handleFormatSelect(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step >= 2 && format && (
        <div className={`step ${step === 2 ? 'active' : 'completed'}`}>
          <h2>2. Select Sub-Format</h2>
          <div className="subformat-grid">
            {Object.entries(formats[format].subformats).map(([key, { label, characters, locations, structure }]) => (
              <button
                key={key}
                className={`subformat-btn ${subformat === key ? 'selected' : ''}`}
                onClick={() => handleSubformatSelect(key)}
              >
                <strong>{label}</strong>
                <span className="subformat-details">
                  {characters} characters • {locations} location{locations !== '1' ? 's' : ''}<br />
                  {structure}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step >= 3 && subformat && (
        <div className={`step ${step === 3 ? 'active' : ''}`}>
          <h2>3. Name Your Project</h2>
          <input
            type="text"
            className="title-input"
            placeholder="Enter project title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            autoFocus
          />
          <button
            className="primary-btn create-btn"
            onClick={handleCreate}
            disabled={!title.trim()}
          >
            Create Project
          </button>
        </div>
      )}
    </div>
  );
};

export default NewProject;
