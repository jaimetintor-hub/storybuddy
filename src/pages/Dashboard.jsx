import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import { getFormatLabel, getSubformatLabel } from '../utils/formats';
import { exportProject, copyForAI } from '../utils/storage';
import './Pages.css';

const Dashboard = () => {
  const { currentProject } = useProjects();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopyForAI = async () => {
    const success = await copyForAI(currentProject);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!currentProject) {
    return (
      <div className="page dashboard-page">
        <div className="no-project">
          <h2>No project selected</h2>
          <p>Select a project from the sidebar or create a new one.</p>
          <button className="primary-btn" onClick={() => navigate('/new')}>
            Create New Project
          </button>
        </div>
      </div>
    );
  }

  const {
    title, format, subformat, created, modified, spark, kernel,
    world, characters, theme, scenes
  } = currentProject;

  const completedScenes = scenes.filter(s => s.status === 'locked' || s.status === 'draft-complete').length;
  const sceneProgress = scenes.length > 0 ? Math.round((completedScenes / scenes.length) * 100) : 0;

  const sections = [
    { name: 'Spark', complete: !!spark, path: '/spark' },
    { name: 'Kernel', complete: !!kernel.protagonist && !!kernel.desire, path: '/spark' },
    { name: 'World', complete: !!world.setting, path: '/world' },
    { name: 'Characters', complete: !!characters.protagonist, path: '/characters' },
    { name: 'Theme', complete: !!theme.question, path: '/theme' },
    { name: 'Structure', complete: Object.keys(currentProject.structure).length > 0, path: '/structure' },
    { name: 'Scenes', complete: scenes.length > 0, path: '/scenes' }
  ];

  const overallProgress = Math.round((sections.filter(s => s.complete).length / sections.length) * 100);

  return (
    <div className="page dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>{title}</h1>
          <p className="project-meta">
            {getFormatLabel(format)} — {getSubformatLabel(format, subformat)}
            <span className="dates"> • Created {created} • Modified {modified}</span>
          </p>
        </div>
        <div className="export-buttons">
          <button className="primary-btn" onClick={handleCopyForAI}>
            {copied ? 'Copied!' : 'Copy for AI'}
          </button>
          <button className="secondary-btn" onClick={() => exportProject(currentProject, 'markdown')}>
            Download
          </button>
        </div>
      </header>

      {copied && (
        <div className="copy-toast">
          Story bible copied! Paste into ChatGPT or Claude for feedback.
        </div>
      )}

      <div className="dashboard-grid">
        <div className="dashboard-card progress-card">
          <h3>Development Progress</h3>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${overallProgress}%` }}></div>
          </div>
          <p className="progress-text">{overallProgress}% complete</p>
          <ul className="section-checklist">
            {sections.map(section => (
              <li
                key={section.name}
                className={section.complete ? 'complete' : ''}
                onClick={() => navigate(section.path)}
              >
                <span className="check">{section.complete ? '✓' : '○'}</span>
                {section.name}
              </li>
            ))}
          </ul>
        </div>

        {spark && (
          <div className="dashboard-card spark-card" onClick={() => navigate('/spark')}>
            <h3>The Spark</h3>
            <p className="spark-text">"{spark}"</p>
          </div>
        )}

        {kernel.protagonist && (
          <div className="dashboard-card kernel-card" onClick={() => navigate('/spark')}>
            <h3>The Kernel</h3>
            <dl className="kernel-summary">
              <dt>Protagonist</dt>
              <dd>{kernel.protagonist}</dd>
              <dt>Desire</dt>
              <dd>{kernel.desire}</dd>
              <dt>Obstacle</dt>
              <dd>{kernel.obstacle}</dd>
              <dt>Stakes</dt>
              <dd>{kernel.stakes}</dd>
            </dl>
          </div>
        )}

        {characters.protagonist && (
          <div className="dashboard-card characters-card" onClick={() => navigate('/characters')}>
            <h3>Characters</h3>
            <ul className="character-list">
              {characters.protagonist && <li><strong>Protagonist:</strong> {characters.protagonist.name}</li>}
              {characters.antagonist && <li><strong>Antagonist:</strong> {characters.antagonist.name}</li>}
              {characters.triangle && <li><strong>Triangle:</strong> {characters.triangle.name}</li>}
              {characters.supporting.length > 0 && (
                <li><strong>Supporting:</strong> {characters.supporting.map(c => c.name).join(', ')}</li>
              )}
            </ul>
          </div>
        )}

        {scenes.length > 0 && (
          <div className="dashboard-card scenes-card" onClick={() => navigate('/scenes')}>
            <h3>Scene Progress</h3>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${sceneProgress}%` }}></div>
            </div>
            <p className="progress-text">{completedScenes} of {scenes.length} scenes complete</p>
          </div>
        )}

        <div className="dashboard-card next-steps-card">
          <h3>What's Next?</h3>
          <ul className="next-steps">
            {!spark && <li onClick={() => navigate('/spark')}>Capture your spark — the initial impulse</li>}
            {spark && !kernel.protagonist && <li onClick={() => navigate('/spark')}>Define the kernel — the dramatic core</li>}
            {kernel.protagonist && !world.setting && <li onClick={() => navigate('/world')}>Build your world — setting and tone</li>}
            {world.setting && !characters.protagonist && <li onClick={() => navigate('/characters')}>Develop your characters</li>}
            {characters.protagonist && !theme.question && <li onClick={() => navigate('/theme')}>Explore your theme</li>}
            {theme.question && scenes.length === 0 && <li onClick={() => navigate('/scenes')}>Start breaking scenes</li>}
            {scenes.length > 0 && completedScenes < scenes.length && <li onClick={() => navigate('/scenes')}>Continue developing scenes</li>}
          </ul>
        </div>

        <div className="dashboard-card ai-tips-card">
          <h3>Using AI Feedback</h3>
          <p>Click <strong>Copy for AI</strong> to copy your full story bible, then paste it into ChatGPT or Claude with prompts like:</p>
          <ul className="ai-prompts">
            <li>"Review this story development and identify any gaps or inconsistencies"</li>
            <li>"What questions should I be asking about my protagonist?"</li>
            <li>"Suggest 3 ways to raise the stakes"</li>
            <li>"Does my theme connect to my character's journey?"</li>
            <li>"Help me brainstorm the midpoint turn"</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
