import { useState, useEffect } from 'react';
import { useProjects } from '../context/ProjectContext';
import './Pages.css';

const World = () => {
  const { currentProject, updateNestedField, updateProjectField } = useProjects();
  const [world, setWorld] = useState({
    setting: '',
    feel: '',
    rules: '',
    texture: ''
  });
  const [influences, setInfluences] = useState({
    writers: [],
    showsFilms: [],
    playsMusicals: [],
    characters: [],
    actors: [],
    other: []
  });
  const [newInfluence, setNewInfluence] = useState({});

  useEffect(() => {
    if (currentProject) {
      setWorld(currentProject.world || { setting: '', feel: '', rules: '', texture: '' });
      setInfluences(currentProject.influences || {
        writers: [], showsFilms: [], playsMusicals: [], characters: [], actors: [], other: []
      });
    }
  }, [currentProject]);

  if (!currentProject) {
    return <div className="page"><p>Please select a project first.</p></div>;
  }

  const handleWorldChange = (field, value) => {
    setWorld(prev => ({ ...prev, [field]: value }));
    updateNestedField('world', field, value);
  };

  const handleAddInfluence = (category) => {
    if (!newInfluence[category]?.trim()) return;
    const updated = {
      ...influences,
      [category]: [...influences[category], newInfluence[category].trim()]
    };
    setInfluences(updated);
    updateProjectField('influences', updated);
    setNewInfluence(prev => ({ ...prev, [category]: '' }));
  };

  const handleRemoveInfluence = (category, index) => {
    const updated = {
      ...influences,
      [category]: influences[category].filter((_, i) => i !== index)
    };
    setInfluences(updated);
    updateProjectField('influences', updated);
  };

  const influenceCategories = [
    { key: 'writers', label: 'Writers you\'re channeling' },
    { key: 'showsFilms', label: 'Shows or films this feels like' },
    { key: 'playsMusicals', label: 'Plays or musicals it echoes' },
    { key: 'characters', label: 'Characters (from other works) this reminds you of' },
    { key: 'actors', label: 'Actors you imagine in roles' },
    { key: 'other', label: 'Music or visual art that captures the tone' }
  ];

  return (
    <div className="page world-page">
      <section className="world-section">
        <h1>World & Tone</h1>
        <p className="section-description">
          Define the universe your story inhabits.
        </p>

        <div className="world-questions">
          <div className="question-group">
            <label>Where and when does this take place?</label>
            <textarea
              placeholder="The setting — time, place, context..."
              value={world.setting}
              onChange={(e) => handleWorldChange('setting', e.target.value)}
            />
          </div>

          <div className="question-group">
            <label>What does this world feel like?</label>
            <span className="hint">Adjectives, impressions</span>
            <textarea
              placeholder="The emotional texture of this world..."
              value={world.feel}
              onChange={(e) => handleWorldChange('feel', e.target.value)}
            />
          </div>

          <div className="question-group">
            <label>What are the rules of this world?</label>
            <span className="hint">Social, physical, economic</span>
            <textarea
              placeholder="How things work here..."
              value={world.rules}
              onChange={(e) => handleWorldChange('rules', e.target.value)}
            />
          </div>

          <div className="question-group">
            <label>What's the texture?</label>
            <span className="hint">Gritty, glossy, warm, cold, saturated, muted</span>
            <textarea
              placeholder="The visual and sensory quality..."
              value={world.texture}
              onChange={(e) => handleWorldChange('texture', e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="influences-section">
        <h2>Influences (The Constellation)</h2>
        <p className="section-description">
          Capture reference points without copying them. These become metadata, not instructions.
        </p>

        <div className="influences-grid">
          {influenceCategories.map(({ key, label }) => (
            <div key={key} className="influence-category">
              <label>{label}</label>
              <div className="influence-input-row">
                <input
                  type="text"
                  placeholder="Add influence..."
                  value={newInfluence[key] || ''}
                  onChange={(e) => setNewInfluence(prev => ({ ...prev, [key]: e.target.value }))}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddInfluence(key)}
                />
                <button onClick={() => handleAddInfluence(key)}>+</button>
              </div>
              <div className="influence-tags">
                {influences[key].map((item, i) => (
                  <span key={i} className="influence-tag">
                    {item}
                    <button onClick={() => handleRemoveInfluence(key, i)}>×</button>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default World;
