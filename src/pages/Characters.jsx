import { useState, useEffect } from 'react';
import { useProjects } from '../context/ProjectContext';
import './Pages.css';

const emptyProtagonist = {
  name: '', age: '', role: '',
  remindsOf: '', thinkTheyAre: '', worldThinksTheyAre: '', fearBecoming: '',
  want: '', need: '', contradiction: '', casting: ''
};

const emptyAntagonist = {
  name: '', relationship: '', want: '', justification: '', darkMirror: ''
};

const emptyTriangle = {
  name: '', relationshipToProtag: '', relationshipToAntag: '', want: ''
};

const emptySupporting = {
  name: '', role: '', want: '', pressure: ''
};

const Characters = () => {
  const { currentProject, updateProjectField } = useProjects();
  const [activeTab, setActiveTab] = useState('protagonist');
  const [characters, setCharacters] = useState({
    protagonist: null,
    antagonist: null,
    triangle: null,
    supporting: []
  });

  useEffect(() => {
    if (currentProject) {
      setCharacters(currentProject.characters || {
        protagonist: null, antagonist: null, triangle: null, supporting: []
      });
    }
  }, [currentProject]);

  if (!currentProject) {
    return <div className="page"><p>Please select a project first.</p></div>;
  }

  const handleCharacterChange = (type, field, value) => {
    let updated;
    if (type === 'protagonist' || type === 'antagonist' || type === 'triangle') {
      const template = type === 'protagonist' ? emptyProtagonist :
                       type === 'antagonist' ? emptyAntagonist : emptyTriangle;
      updated = {
        ...characters,
        [type]: { ...(characters[type] || template), [field]: value }
      };
    }
    setCharacters(updated);
    updateProjectField('characters', updated);
  };

  const handleSupportingChange = (index, field, value) => {
    const updated = {
      ...characters,
      supporting: characters.supporting.map((char, i) =>
        i === index ? { ...char, [field]: value } : char
      )
    };
    setCharacters(updated);
    updateProjectField('characters', updated);
  };

  const addSupporting = () => {
    const updated = {
      ...characters,
      supporting: [...characters.supporting, { ...emptySupporting }]
    };
    setCharacters(updated);
    updateProjectField('characters', updated);
  };

  const removeSupporting = (index) => {
    const updated = {
      ...characters,
      supporting: characters.supporting.filter((_, i) => i !== index)
    };
    setCharacters(updated);
    updateProjectField('characters', updated);
  };

  const protagonist = characters.protagonist || emptyProtagonist;
  const antagonist = characters.antagonist || emptyAntagonist;
  const triangle = characters.triangle || emptyTriangle;

  return (
    <div className="page characters-page">
      <h1>Characters</h1>

      <div className="character-tabs">
        <button className={activeTab === 'protagonist' ? 'active' : ''} onClick={() => setActiveTab('protagonist')}>
          Protagonist
        </button>
        <button className={activeTab === 'antagonist' ? 'active' : ''} onClick={() => setActiveTab('antagonist')}>
          Antagonist
        </button>
        <button className={activeTab === 'triangle' ? 'active' : ''} onClick={() => setActiveTab('triangle')}>
          The Triangle
        </button>
        <button className={activeTab === 'supporting' ? 'active' : ''} onClick={() => setActiveTab('supporting')}>
          Supporting ({characters.supporting.length})
        </button>
      </div>

      {activeTab === 'protagonist' && (
        <section className="character-section">
          <h2>Protagonist Deep Dive</h2>

          <div className="character-form">
            <div className="form-row three-col">
              <div className="question-group">
                <label>Name</label>
                <input type="text" value={protagonist.name}
                  onChange={(e) => handleCharacterChange('protagonist', 'name', e.target.value)} />
              </div>
              <div className="question-group">
                <label>Age</label>
                <input type="text" value={protagonist.age}
                  onChange={(e) => handleCharacterChange('protagonist', 'age', e.target.value)} />
              </div>
              <div className="question-group">
                <label>Role in the world</label>
                <input type="text" placeholder="Job, position, family role"
                  value={protagonist.role}
                  onChange={(e) => handleCharacterChange('protagonist', 'role', e.target.value)} />
              </div>
            </div>

            <h3>The Four Questions</h3>
            <div className="question-group">
              <label>1. Who does this person remind you of?</label>
              <span className="hint">Real or fictional</span>
              <textarea value={protagonist.remindsOf}
                onChange={(e) => handleCharacterChange('protagonist', 'remindsOf', e.target.value)} />
            </div>
            <div className="question-group">
              <label>2. Who do they think they are?</label>
              <textarea value={protagonist.thinkTheyAre}
                onChange={(e) => handleCharacterChange('protagonist', 'thinkTheyAre', e.target.value)} />
            </div>
            <div className="question-group">
              <label>3. Who does the world think they are?</label>
              <textarea value={protagonist.worldThinksTheyAre}
                onChange={(e) => handleCharacterChange('protagonist', 'worldThinksTheyAre', e.target.value)} />
            </div>
            <div className="question-group">
              <label>4. Who do they fear becoming?</label>
              <textarea value={protagonist.fearBecoming}
                onChange={(e) => handleCharacterChange('protagonist', 'fearBecoming', e.target.value)} />
            </div>

            <h3>Want & Need</h3>
            <div className="form-row two-col">
              <div className="question-group">
                <label>What do they want?</label>
                <span className="hint">External goal</span>
                <textarea value={protagonist.want}
                  onChange={(e) => handleCharacterChange('protagonist', 'want', e.target.value)} />
              </div>
              <div className="question-group">
                <label>What do they actually need?</label>
                <span className="hint">Internal, may not know it</span>
                <textarea value={protagonist.need}
                  onChange={(e) => handleCharacterChange('protagonist', 'need', e.target.value)} />
              </div>
            </div>

            <div className="question-group">
              <label>Contradiction</label>
              <span className="hint">The gap between their public self and private self</span>
              <textarea value={protagonist.contradiction}
                onChange={(e) => handleCharacterChange('protagonist', 'contradiction', e.target.value)} />
            </div>

            <div className="question-group">
              <label>Casting imagination</label>
              <span className="hint">Actor/actress you imagine (purely for reference)</span>
              <input type="text" value={protagonist.casting}
                onChange={(e) => handleCharacterChange('protagonist', 'casting', e.target.value)} />
            </div>
          </div>
        </section>
      )}

      {activeTab === 'antagonist' && (
        <section className="character-section">
          <h2>Antagonist / Opposition</h2>

          <div className="character-form">
            <div className="form-row two-col">
              <div className="question-group">
                <label>Name</label>
                <input type="text" value={antagonist.name}
                  onChange={(e) => handleCharacterChange('antagonist', 'name', e.target.value)} />
              </div>
              <div className="question-group">
                <label>Relationship to protagonist</label>
                <input type="text" value={antagonist.relationship}
                  onChange={(e) => handleCharacterChange('antagonist', 'relationship', e.target.value)} />
              </div>
            </div>

            <div className="question-group">
              <label>What do they want?</label>
              <textarea value={antagonist.want}
                onChange={(e) => handleCharacterChange('antagonist', 'want', e.target.value)} />
            </div>

            <div className="question-group">
              <label>Why are they justified in their own mind?</label>
              <textarea value={antagonist.justification}
                onChange={(e) => handleCharacterChange('antagonist', 'justification', e.target.value)} />
            </div>

            <div className="question-group">
              <label>How are they a dark mirror of the protagonist?</label>
              <textarea value={antagonist.darkMirror}
                onChange={(e) => handleCharacterChange('antagonist', 'darkMirror', e.target.value)} />
            </div>
          </div>
        </section>
      )}

      {activeTab === 'triangle' && (
        <section className="character-section">
          <h2>The Triangle</h2>
          <p className="section-description">The third point that creates dynamic tension.</p>

          <div className="character-form">
            <div className="question-group">
              <label>Name</label>
              <input type="text" value={triangle.name}
                onChange={(e) => handleCharacterChange('triangle', 'name', e.target.value)} />
            </div>

            <div className="form-row two-col">
              <div className="question-group">
                <label>Relationship to protagonist</label>
                <textarea value={triangle.relationshipToProtag}
                  onChange={(e) => handleCharacterChange('triangle', 'relationshipToProtag', e.target.value)} />
              </div>
              <div className="question-group">
                <label>Relationship to antagonist</label>
                <textarea value={triangle.relationshipToAntag}
                  onChange={(e) => handleCharacterChange('triangle', 'relationshipToAntag', e.target.value)} />
              </div>
            </div>

            <div className="question-group">
              <label>What do they want that complicates both sides?</label>
              <textarea value={triangle.want}
                onChange={(e) => handleCharacterChange('triangle', 'want', e.target.value)} />
            </div>
          </div>
        </section>
      )}

      {activeTab === 'supporting' && (
        <section className="character-section">
          <h2>Supporting Characters</h2>
          <button className="secondary-btn add-btn" onClick={addSupporting}>+ Add Character</button>

          {characters.supporting.map((char, index) => (
            <div key={index} className="supporting-card">
              <div className="supporting-header">
                <h3>Character {index + 1}</h3>
                <button className="remove-btn" onClick={() => removeSupporting(index)}>Remove</button>
              </div>
              <div className="character-form">
                <div className="form-row two-col">
                  <div className="question-group">
                    <label>Name</label>
                    <input type="text" value={char.name}
                      onChange={(e) => handleSupportingChange(index, 'name', e.target.value)} />
                  </div>
                  <div className="question-group">
                    <label>Role/function in the story</label>
                    <input type="text" value={char.role}
                      onChange={(e) => handleSupportingChange(index, 'role', e.target.value)} />
                  </div>
                </div>
                <div className="form-row two-col">
                  <div className="question-group">
                    <label>What do they want?</label>
                    <textarea value={char.want}
                      onChange={(e) => handleSupportingChange(index, 'want', e.target.value)} />
                  </div>
                  <div className="question-group">
                    <label>How do they pressure the protagonist?</label>
                    <textarea value={char.pressure}
                      onChange={(e) => handleSupportingChange(index, 'pressure', e.target.value)} />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {characters.supporting.length === 0 && (
            <p className="empty-state">No supporting characters yet. Click "Add Character" to create one.</p>
          )}
        </section>
      )}
    </div>
  );
};

export default Characters;
