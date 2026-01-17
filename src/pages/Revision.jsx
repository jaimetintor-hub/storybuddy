import { useState, useEffect } from 'react';
import { useProjects } from '../context/ProjectContext';
import { generateId } from '../utils/storage';
import './Pages.css';

const focusOptions = ['Dialogue', 'Structure', 'Character', 'Pacing', 'Theme', 'World-building', 'Tone', 'Other'];

const Revision = () => {
  const { currentProject, updateProjectField } = useProjects();
  const [revisions, setRevisions] = useState([]);

  useEffect(() => {
    if (currentProject) {
      setRevisions(currentProject.revisions || []);
    }
  }, [currentProject]);

  if (!currentProject) {
    return <div className="page"><p>Please select a project first.</p></div>;
  }

  const saveRevisions = (updated) => {
    setRevisions(updated);
    updateProjectField('revisions', updated);
  };

  const addRevision = () => {
    const newRevision = {
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      focus: [],
      whatChanged: '',
      needsWork: ''
    };
    saveRevisions([newRevision, ...revisions]);
  };

  const updateRevision = (id, field, value) => {
    const updated = revisions.map(r => r.id === id ? { ...r, [field]: value } : r);
    saveRevisions(updated);
  };

  const toggleFocus = (id, focus) => {
    const revision = revisions.find(r => r.id === id);
    const focuses = revision.focus.includes(focus)
      ? revision.focus.filter(f => f !== focus)
      : [...revision.focus, focus];
    updateRevision(id, 'focus', focuses);
  };

  const deleteRevision = (id) => {
    if (!window.confirm('Delete this revision entry?')) return;
    saveRevisions(revisions.filter(r => r.id !== id));
  };

  return (
    <div className="page revision-page">
      <h1>Revision Tracker</h1>
      <p className="section-description">Track changes across drafts.</p>

      <button className="primary-btn" onClick={addRevision}>+ New Revision Pass</button>

      <div className="revision-timeline">
        {revisions.map((rev, index) => (
          <div key={rev.id} className="revision-card">
            <div className="revision-header">
              <div className="revision-date">
                <input
                  type="date"
                  value={rev.date}
                  onChange={(e) => updateRevision(rev.id, 'date', e.target.value)}
                />
              </div>
              <span className="revision-num">Pass #{revisions.length - index}</span>
              <button className="remove-btn" onClick={() => deleteRevision(rev.id)}>×</button>
            </div>

            <div className="revision-focus">
              <label>Focus areas:</label>
              <div className="focus-tags">
                {focusOptions.map(focus => (
                  <button
                    key={focus}
                    className={`focus-tag ${rev.focus.includes(focus) ? 'selected' : ''}`}
                    onClick={() => toggleFocus(rev.id, focus)}
                  >
                    {focus}
                  </button>
                ))}
              </div>
            </div>

            <div className="revision-content">
              <div className="question-group">
                <label>What changed?</label>
                <textarea
                  placeholder="Describe the changes made in this pass..."
                  value={rev.whatChanged}
                  onChange={(e) => updateRevision(rev.id, 'whatChanged', e.target.value)}
                />
              </div>
              <div className="question-group">
                <label>What still needs work?</label>
                <textarea
                  placeholder="Note areas that need further attention..."
                  value={rev.needsWork}
                  onChange={(e) => updateRevision(rev.id, 'needsWork', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}

        {revisions.length === 0 && (
          <div className="empty-state">
            <p>No revision passes recorded yet.</p>
            <p>Start tracking your revisions by clicking "New Revision Pass".</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Revision;
