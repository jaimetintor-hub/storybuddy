import { useState, useEffect } from 'react';
import { useProjects } from '../context/ProjectContext';
import { generateId } from '../utils/storage';
import './Pages.css';

const emptyScene = {
  id: '',
  location: '',
  characters: [],
  summary: '',
  purposes: [],
  protagonistWant: '',
  obstacle: '',
  turn: '',
  status: 'not-started',
  beats: [],
  pastedScene: '',
  feedback: { working: '', needsAttention: '' }
};

const purposeOptions = [
  'Advances plot', 'Reveals character', 'Explores theme',
  'Builds relationship', 'Raises stakes', 'Provides information', 'Creates atmosphere'
];

const statusOptions = [
  { value: 'not-started', label: 'Not started' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'draft-complete', label: 'Draft complete' },
  { value: 'needs-revision', label: 'Needs revision' },
  { value: 'locked', label: 'Locked' }
];

const Scenes = () => {
  const { currentProject, updateProjectField } = useProjects();
  const [scenes, setScenes] = useState([]);
  const [sequences, setSequences] = useState([]);
  const [activeScene, setActiveScene] = useState(null);
  const [activeTab, setActiveTab] = useState('scenes');
  const [showBeats, setShowBeats] = useState(false);

  useEffect(() => {
    if (currentProject) {
      setScenes(currentProject.scenes || []);
      setSequences(currentProject.sequences || []);
    }
  }, [currentProject]);

  if (!currentProject) {
    return <div className="page"><p>Please select a project first.</p></div>;
  }

  const saveScenes = (updated) => {
    setScenes(updated);
    updateProjectField('scenes', updated);
  };

  const saveSequences = (updated) => {
    setSequences(updated);
    updateProjectField('sequences', updated);
  };

  const addScene = () => {
    const newScene = { ...emptyScene, id: generateId() };
    const updated = [...scenes, newScene];
    saveScenes(updated);
    setActiveScene(newScene.id);
  };

  const updateScene = (id, field, value) => {
    const updated = scenes.map(s => s.id === id ? { ...s, [field]: value } : s);
    saveScenes(updated);
  };

  const deleteScene = (id) => {
    if (!window.confirm('Delete this scene?')) return;
    const updated = scenes.filter(s => s.id !== id);
    saveScenes(updated);
    if (activeScene === id) setActiveScene(null);
  };

  const togglePurpose = (sceneId, purpose) => {
    const scene = scenes.find(s => s.id === sceneId);
    const purposes = scene.purposes.includes(purpose)
      ? scene.purposes.filter(p => p !== purpose)
      : [...scene.purposes, purpose];
    updateScene(sceneId, 'purposes', purposes);
  };

  const addBeat = (sceneId) => {
    const scene = scenes.find(s => s.id === sceneId);
    const beats = [...scene.beats, { id: generateId(), what: '', upperHand: '', tactic: '', shift: '' }];
    updateScene(sceneId, 'beats', beats);
  };

  const updateBeat = (sceneId, beatId, field, value) => {
    const scene = scenes.find(s => s.id === sceneId);
    const beats = scene.beats.map(b => b.id === beatId ? { ...b, [field]: value } : b);
    updateScene(sceneId, 'beats', beats);
  };

  const deleteBeat = (sceneId, beatId) => {
    const scene = scenes.find(s => s.id === sceneId);
    const beats = scene.beats.filter(b => b.id !== beatId);
    updateScene(sceneId, 'beats', beats);
  };

  const addSequence = () => {
    const newSeq = { id: generateId(), name: '', purpose: '', structurePosition: '' };
    saveSequences([...sequences, newSeq]);
  };

  const updateSequence = (id, field, value) => {
    const updated = sequences.map(s => s.id === id ? { ...s, [field]: value } : s);
    saveSequences(updated);
  };

  const deleteSequence = (id) => {
    saveSequences(sequences.filter(s => s.id !== id));
  };

  const currentScene = scenes.find(s => s.id === activeScene);

  return (
    <div className="page scenes-page">
      <h1>Breaking Story</h1>

      <div className="scenes-tabs">
        <button className={activeTab === 'scenes' ? 'active' : ''} onClick={() => setActiveTab('scenes')}>
          Scene Cards ({scenes.length})
        </button>
        <button className={activeTab === 'sequences' ? 'active' : ''} onClick={() => setActiveTab('sequences')}>
          Sequences ({sequences.length})
        </button>
      </div>

      {activeTab === 'sequences' && (
        <section className="sequences-section">
          <p className="section-description">Group scenes into sequences — chunks of related action.</p>
          <button className="secondary-btn" onClick={addSequence}>+ Add Sequence</button>

          <div className="sequences-list">
            {sequences.map((seq, i) => (
              <div key={seq.id} className="sequence-card">
                <div className="sequence-header">
                  <span className="sequence-num">{i + 1}</span>
                  <input
                    type="text"
                    className="sequence-name"
                    placeholder="Sequence name..."
                    value={seq.name}
                    onChange={(e) => updateSequence(seq.id, 'name', e.target.value)}
                  />
                  <button className="remove-btn" onClick={() => deleteSequence(seq.id)}>×</button>
                </div>
                <div className="sequence-fields">
                  <div className="question-group">
                    <label>Purpose (what does this sequence accomplish?)</label>
                    <textarea value={seq.purpose} onChange={(e) => updateSequence(seq.id, 'purpose', e.target.value)} />
                  </div>
                  <div className="question-group">
                    <label>Where in the structure?</label>
                    <input type="text" value={seq.structurePosition} onChange={(e) => updateSequence(seq.id, 'structurePosition', e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'scenes' && (
        <div className="scenes-layout">
          <aside className="scenes-list">
            <button className="secondary-btn add-scene-btn" onClick={addScene}>+ Add Scene</button>
            {scenes.map((scene, i) => (
              <div
                key={scene.id}
                className={`scene-list-item ${activeScene === scene.id ? 'active' : ''} status-${scene.status}`}
                onClick={() => setActiveScene(scene.id)}
              >
                <span className="scene-num">{i + 1}</span>
                <span className="scene-summary">{scene.summary || 'Untitled scene'}</span>
                <span className={`status-dot status-${scene.status}`}></span>
              </div>
            ))}
            {scenes.length === 0 && <p className="empty-state">No scenes yet</p>}
          </aside>

          <main className="scene-detail">
            {currentScene ? (
              <>
                <div className="scene-header">
                  <h2>Scene {scenes.findIndex(s => s.id === currentScene.id) + 1}</h2>
                  <select
                    value={currentScene.status}
                    onChange={(e) => updateScene(currentScene.id, 'status', e.target.value)}
                    className={`status-select status-${currentScene.status}`}
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <button className="remove-btn" onClick={() => deleteScene(currentScene.id)}>Delete</button>
                </div>

                <div className="scene-form">
                  <div className="form-row two-col">
                    <div className="question-group">
                      <label>Location</label>
                      <input
                        type="text"
                        value={currentScene.location}
                        onChange={(e) => updateScene(currentScene.id, 'location', e.target.value)}
                      />
                    </div>
                    <div className="question-group">
                      <label>Characters present</label>
                      <input
                        type="text"
                        placeholder="Comma-separated"
                        value={currentScene.characters?.join(', ') || ''}
                        onChange={(e) => updateScene(currentScene.id, 'characters', e.target.value.split(',').map(c => c.trim()).filter(Boolean))}
                      />
                    </div>
                  </div>

                  <div className="question-group">
                    <label>One-sentence summary</label>
                    <input
                      type="text"
                      value={currentScene.summary}
                      onChange={(e) => updateScene(currentScene.id, 'summary', e.target.value)}
                    />
                  </div>

                  <div className="question-group">
                    <label>Scene purpose (select all that apply)</label>
                    <div className="purpose-tags">
                      {purposeOptions.map(purpose => (
                        <button
                          key={purpose}
                          className={`purpose-tag ${currentScene.purposes?.includes(purpose) ? 'selected' : ''}`}
                          onClick={() => togglePurpose(currentScene.id, purpose)}
                        >
                          {purpose}
                        </button>
                      ))}
                    </div>
                  </div>

                  <h3>Scene Dynamics</h3>
                  <div className="question-group">
                    <label>What does the protagonist want in this scene?</label>
                    <textarea
                      value={currentScene.protagonistWant}
                      onChange={(e) => updateScene(currentScene.id, 'protagonistWant', e.target.value)}
                    />
                  </div>
                  <div className="question-group">
                    <label>What's the obstacle?</label>
                    <textarea
                      value={currentScene.obstacle}
                      onChange={(e) => updateScene(currentScene.id, 'obstacle', e.target.value)}
                    />
                  </div>
                  <div className="question-group">
                    <label>What's the turn? (How does the scene change?)</label>
                    <textarea
                      value={currentScene.turn}
                      onChange={(e) => updateScene(currentScene.id, 'turn', e.target.value)}
                    />
                  </div>

                  <div className="beats-section">
                    <div className="beats-header">
                      <h3>Beat Breakdown</h3>
                      <button className="secondary-btn small" onClick={() => setShowBeats(!showBeats)}>
                        {showBeats ? 'Hide' : 'Show'} Beats
                      </button>
                    </div>

                    {showBeats && (
                      <>
                        <button className="secondary-btn small" onClick={() => addBeat(currentScene.id)}>+ Add Beat</button>
                        <div className="beats-list">
                          {currentScene.beats?.map((beat, i) => (
                            <div key={beat.id} className="beat-card">
                              <div className="beat-header">
                                <span className="beat-num">Beat {i + 1}</span>
                                <button className="remove-btn small" onClick={() => deleteBeat(currentScene.id, beat.id)}>×</button>
                              </div>
                              <div className="beat-fields">
                                <input placeholder="What happens?" value={beat.what} onChange={(e) => updateBeat(currentScene.id, beat.id, 'what', e.target.value)} />
                                <input placeholder="Who has the upper hand?" value={beat.upperHand} onChange={(e) => updateBeat(currentScene.id, beat.id, 'upperHand', e.target.value)} />
                                <input placeholder="What tactic is being used?" value={beat.tactic} onChange={(e) => updateBeat(currentScene.id, beat.id, 'tactic', e.target.value)} />
                                <input placeholder="Where's the shift?" value={beat.shift} onChange={(e) => updateBeat(currentScene.id, beat.id, 'shift', e.target.value)} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  <div className="paste-section">
                    <h3>Scene Paste & Review</h3>
                    <p className="hint">Paste your scene from Final Draft or other software for tracking.</p>
                    <textarea
                      className="pasted-scene"
                      placeholder="Paste scene text here..."
                      value={currentScene.pastedScene}
                      onChange={(e) => updateScene(currentScene.id, 'pastedScene', e.target.value)}
                    />
                    <div className="form-row two-col">
                      <div className="question-group">
                        <label>What's working?</label>
                        <textarea
                          value={currentScene.feedback?.working || ''}
                          onChange={(e) => updateScene(currentScene.id, 'feedback', { ...currentScene.feedback, working: e.target.value })}
                        />
                      </div>
                      <div className="question-group">
                        <label>What needs attention?</label>
                        <textarea
                          value={currentScene.feedback?.needsAttention || ''}
                          onChange={(e) => updateScene(currentScene.id, 'feedback', { ...currentScene.feedback, needsAttention: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="no-scene-selected">
                <p>Select a scene or add a new one</p>
              </div>
            )}
          </main>
        </div>
      )}
    </div>
  );
};

export default Scenes;
