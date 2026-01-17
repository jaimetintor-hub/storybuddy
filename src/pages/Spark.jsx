import { useState, useEffect } from 'react';
import { useProjects } from '../context/ProjectContext';
import './Pages.css';

const Spark = () => {
  const { currentProject, updateProjectField, updateNestedField } = useProjects();
  const [spark, setSpark] = useState('');
  const [kernel, setKernel] = useState({
    protagonist: '',
    desire: '',
    obstacle: '',
    stakes: '',
    incitingIncident: '',
    centralQuestion: ''
  });

  useEffect(() => {
    if (currentProject) {
      setSpark(currentProject.spark || '');
      setKernel(currentProject.kernel || {
        protagonist: '',
        desire: '',
        obstacle: '',
        stakes: '',
        incitingIncident: '',
        centralQuestion: ''
      });
    }
  }, [currentProject]);

  if (!currentProject) {
    return <div className="page"><p>Please select a project first.</p></div>;
  }

  const handleSparkChange = (value) => {
    setSpark(value);
    updateProjectField('spark', value);
  };

  const handleKernelChange = (field, value) => {
    setKernel(prev => ({ ...prev, [field]: value }));
    updateNestedField('kernel', field, value);
  };

  const kernelComplete = kernel.protagonist && kernel.desire && kernel.obstacle && kernel.stakes && kernel.incitingIncident;

  return (
    <div className="page spark-page">
      <section className="spark-section">
        <h1>The Spark</h1>
        <p className="section-description">
          Where every project begins. Capture the initial impulse — it could be anything:
          a character, an image, a phrase, a feeling, a question, a memory. Just put it down.
        </p>
        <textarea
          className="spark-input"
          placeholder="What's the spark? Get something on the page before the critical brain activates..."
          value={spark}
          onChange={(e) => handleSparkChange(e.target.value)}
        />
      </section>

      <section className="kernel-section">
        <h2>The Kernel</h2>
        <p className="section-description">
          The dramatic core. Five essential questions that define your story.
        </p>

        <div className="kernel-questions">
          <div className="question-group">
            <label>1. Who is this about?</label>
            <span className="hint">The protagonist</span>
            <textarea
              placeholder="Your main character..."
              value={kernel.protagonist}
              onChange={(e) => handleKernelChange('protagonist', e.target.value)}
            />
          </div>

          <div className="question-group">
            <label>2. What do they want?</label>
            <span className="hint">The desire — external goal</span>
            <textarea
              placeholder="What drives them..."
              value={kernel.desire}
              onChange={(e) => handleKernelChange('desire', e.target.value)}
            />
          </div>

          <div className="question-group">
            <label>3. What's in the way?</label>
            <span className="hint">The obstacle</span>
            <textarea
              placeholder="What stands between them and what they want..."
              value={kernel.obstacle}
              onChange={(e) => handleKernelChange('obstacle', e.target.value)}
            />
          </div>

          <div className="question-group">
            <label>4. What happens if they fail?</label>
            <span className="hint">The stakes</span>
            <textarea
              placeholder="Why does this matter..."
              value={kernel.stakes}
              onChange={(e) => handleKernelChange('stakes', e.target.value)}
            />
          </div>

          <div className="question-group">
            <label>5. What's the first irreversible action?</label>
            <span className="hint">The inciting incident</span>
            <textarea
              placeholder="The moment everything changes..."
              value={kernel.incitingIncident}
              onChange={(e) => handleKernelChange('incitingIncident', e.target.value)}
            />
          </div>

          <div className="question-group optional">
            <label>6. What question is this story asking? (Optional)</label>
            <span className="hint">Theme as inquiry</span>
            <textarea
              placeholder="The deeper question being explored..."
              value={kernel.centralQuestion}
              onChange={(e) => handleKernelChange('centralQuestion', e.target.value)}
            />
          </div>
        </div>

        {kernelComplete && (
          <div className="kernel-card">
            <h3>Your Kernel</h3>
            <div className="kernel-summary">
              <p><strong>{kernel.protagonist}</strong> wants <strong>{kernel.desire}</strong>,
              but <strong>{kernel.obstacle}</strong>. If they fail, <strong>{kernel.stakes}</strong>.
              It all begins when <strong>{kernel.incitingIncident}</strong>.</p>
              {kernel.centralQuestion && (
                <p className="central-question">Central Question: {kernel.centralQuestion}</p>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Spark;
