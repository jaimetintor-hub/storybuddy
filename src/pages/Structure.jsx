import { useState, useEffect } from 'react';
import { useProjects } from '../context/ProjectContext';
import './Pages.css';

const Structure = () => {
  const { currentProject, updateProjectField } = useProjects();
  const [structure, setStructure] = useState({});

  useEffect(() => {
    if (currentProject) {
      setStructure(currentProject.structure || {});
    }
  }, [currentProject]);

  if (!currentProject) {
    return <div className="page"><p>Please select a project first.</p></div>;
  }

  const handleChange = (field, value) => {
    const updated = { ...structure, [field]: value };
    setStructure(updated);
    updateProjectField('structure', updated);
  };

  const { format, subformat } = currentProject;

  // TV Half-Hour Structure
  if (format === 'television' && subformat === 'half-hour') {
    return (
      <div className="page structure-page">
        <h1>Structure: Half-Hour Pilot</h1>
        <p className="section-description">Teaser + 2 Acts with A/B stories</p>

        <section className="structure-section">
          <h2>Teaser</h2>
          <div className="question-group">
            <label>What's the hook?</label>
            <textarea value={structure.teaserHook || ''} onChange={(e) => handleChange('teaserHook', e.target.value)} />
          </div>
          <div className="question-group">
            <label>What question does it raise?</label>
            <textarea value={structure.teaserQuestion || ''} onChange={(e) => handleChange('teaserQuestion', e.target.value)} />
          </div>
          <div className="question-group">
            <label>How does it establish tone?</label>
            <textarea value={structure.teaserTone || ''} onChange={(e) => handleChange('teaserTone', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>A-Story (Engine)</h2>
          <div className="question-group">
            <label>What's the central conflict of this episode?</label>
            <textarea value={structure.aStoryConflict || ''} onChange={(e) => handleChange('aStoryConflict', e.target.value)} />
          </div>
          <div className="question-group">
            <label>What makes this story repeatable (series potential)?</label>
            <textarea value={structure.aStoryRepeatable || ''} onChange={(e) => handleChange('aStoryRepeatable', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>B-Story (Intimacy)</h2>
          <div className="question-group">
            <label>What relationship gets explored?</label>
            <textarea value={structure.bStoryRelationship || ''} onChange={(e) => handleChange('bStoryRelationship', e.target.value)} />
          </div>
          <div className="question-group">
            <label>How does it comment on the A-story?</label>
            <textarea value={structure.bStoryComment || ''} onChange={(e) => handleChange('bStoryComment', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>Act Breaks</h2>
          <div className="question-group">
            <label>Act 1 out: What complication raises stakes?</label>
            <textarea value={structure.act1Out || ''} onChange={(e) => handleChange('act1Out', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Act 2 out: What reversal or climax?</label>
            <textarea value={structure.act2Out || ''} onChange={(e) => handleChange('act2Out', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>Pilot-Specific</h2>
          <div className="question-group">
            <label>What's the world status quo before the pilot?</label>
            <textarea value={structure.statusQuo || ''} onChange={(e) => handleChange('statusQuo', e.target.value)} />
          </div>
          <div className="question-group">
            <label>What permanently changes by the end?</label>
            <textarea value={structure.permanentChange || ''} onChange={(e) => handleChange('permanentChange', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Why does the series start NOW?</label>
            <textarea value={structure.whyNow || ''} onChange={(e) => handleChange('whyNow', e.target.value)} />
          </div>
        </section>
      </div>
    );
  }

  // TV Hour-Long Structure
  if (format === 'television' && (subformat === 'hour-long' || subformat === 'limited')) {
    return (
      <div className="page structure-page">
        <h1>Structure: Hour-Long Pilot</h1>
        <p className="section-description">Teaser + 4-5 Acts with A/B/C stories</p>

        <section className="structure-section">
          <h2>Teaser</h2>
          <div className="question-group">
            <label>What's the hook?</label>
            <textarea value={structure.teaserHook || ''} onChange={(e) => handleChange('teaserHook', e.target.value)} />
          </div>
          <div className="question-group">
            <label>What question does it raise?</label>
            <textarea value={structure.teaserQuestion || ''} onChange={(e) => handleChange('teaserQuestion', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>A-Story (Engine)</h2>
          <div className="question-group">
            <label>Central conflict</label>
            <textarea value={structure.aStoryConflict || ''} onChange={(e) => handleChange('aStoryConflict', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>B-Story</h2>
          <div className="question-group">
            <label>Relationship explored</label>
            <textarea value={structure.bStoryRelationship || ''} onChange={(e) => handleChange('bStoryRelationship', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>C-Story (Optional)</h2>
          <div className="question-group">
            <label>Runner or comic relief</label>
            <textarea value={structure.cStory || ''} onChange={(e) => handleChange('cStory', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>Act Breaks</h2>
          {[1, 2, 3, 4, 5].map(num => (
            <div className="question-group" key={num}>
              <label>Act {num} out</label>
              <textarea value={structure[`act${num}Out`] || ''} onChange={(e) => handleChange(`act${num}Out`, e.target.value)} />
            </div>
          ))}
        </section>

        <section className="structure-section">
          <h2>Midpoint</h2>
          <div className="question-group">
            <label>What's the midpoint turn?</label>
            <textarea value={structure.midpoint || ''} onChange={(e) => handleChange('midpoint', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>Pilot-Specific</h2>
          <div className="question-group">
            <label>Status quo before pilot</label>
            <textarea value={structure.statusQuo || ''} onChange={(e) => handleChange('statusQuo', e.target.value)} />
          </div>
          <div className="question-group">
            <label>What permanently changes</label>
            <textarea value={structure.permanentChange || ''} onChange={(e) => handleChange('permanentChange', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Why now?</label>
            <textarea value={structure.whyNow || ''} onChange={(e) => handleChange('whyNow', e.target.value)} />
          </div>
        </section>
      </div>
    );
  }

  // Theatre Full-Length Structure
  if (format === 'theatre' && (subformat === 'full-length' || subformat === 'musical')) {
    return (
      <div className="page structure-page">
        <h1>Structure: Full-Length Play</h1>
        <p className="section-description">Two or three act structure</p>

        <section className="structure-section">
          <h2>Act One</h2>
          <div className="question-group">
            <label>World before disruption</label>
            <textarea value={structure.act1World || ''} onChange={(e) => handleChange('act1World', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Inciting incident</label>
            <textarea value={structure.act1Inciting || ''} onChange={(e) => handleChange('act1Inciting', e.target.value)} />
          </div>
          <div className="question-group">
            <label>First act climax / point of no return</label>
            <textarea value={structure.act1Climax || ''} onChange={(e) => handleChange('act1Climax', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>Act Two</h2>
          <div className="question-group">
            <label>Complication and rising action</label>
            <textarea value={structure.act2Rising || ''} onChange={(e) => handleChange('act2Rising', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Midpoint shift</label>
            <textarea value={structure.act2Midpoint || ''} onChange={(e) => handleChange('act2Midpoint', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Crisis and climax</label>
            <textarea value={structure.act2Climax || ''} onChange={(e) => handleChange('act2Climax', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Resolution</label>
            <textarea value={structure.act2Resolution || ''} onChange={(e) => handleChange('act2Resolution', e.target.value)} />
          </div>
        </section>
      </div>
    );
  }

  // Film Feature Structure
  if (format === 'screenplay' && subformat === 'feature') {
    return (
      <div className="page structure-page">
        <h1>Structure: Feature Film</h1>
        <p className="section-description">Three-act structure</p>

        <section className="structure-section">
          <h2>Act 1: Setup</h2>
          <div className="question-group">
            <label>Opening image / world setup</label>
            <textarea value={structure.act1Setup || ''} onChange={(e) => handleChange('act1Setup', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Inciting incident</label>
            <textarea value={structure.act1Inciting || ''} onChange={(e) => handleChange('act1Inciting', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Break into Two</label>
            <textarea value={structure.act1Break || ''} onChange={(e) => handleChange('act1Break', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>Act 2A: Fun and Games</h2>
          <div className="question-group">
            <label>Promise of the premise</label>
            <textarea value={structure.act2aPromise || ''} onChange={(e) => handleChange('act2aPromise', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Midpoint: Shift from reactive to active</label>
            <textarea value={structure.midpoint || ''} onChange={(e) => handleChange('midpoint', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>Act 2B: Bad Guys Close In</h2>
          <div className="question-group">
            <label>Rising pressure</label>
            <textarea value={structure.act2bPressure || ''} onChange={(e) => handleChange('act2bPressure', e.target.value)} />
          </div>
          <div className="question-group">
            <label>All is lost moment</label>
            <textarea value={structure.allIsLost || ''} onChange={(e) => handleChange('allIsLost', e.target.value)} />
          </div>
        </section>

        <section className="structure-section">
          <h2>Act 3: Finale</h2>
          <div className="question-group">
            <label>Break into Three</label>
            <textarea value={structure.act3Break || ''} onChange={(e) => handleChange('act3Break', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Climax</label>
            <textarea value={structure.act3Climax || ''} onChange={(e) => handleChange('act3Climax', e.target.value)} />
          </div>
          <div className="question-group">
            <label>Resolution / Final image</label>
            <textarea value={structure.act3Resolution || ''} onChange={(e) => handleChange('act3Resolution', e.target.value)} />
          </div>
        </section>
      </div>
    );
  }

  // Default / Short formats
  return (
    <div className="page structure-page">
      <h1>Structure</h1>
      <p className="section-description">Define your story's dramatic structure.</p>

      <section className="structure-section">
        <div className="question-group">
          <label>Beginning: Setup and inciting incident</label>
          <textarea value={structure.beginning || ''} onChange={(e) => handleChange('beginning', e.target.value)} />
        </div>
        <div className="question-group">
          <label>Middle: Complication and rising action</label>
          <textarea value={structure.middle || ''} onChange={(e) => handleChange('middle', e.target.value)} />
        </div>
        <div className="question-group">
          <label>End: Climax and resolution</label>
          <textarea value={structure.end || ''} onChange={(e) => handleChange('end', e.target.value)} />
        </div>
      </section>
    </div>
  );
};

export default Structure;
