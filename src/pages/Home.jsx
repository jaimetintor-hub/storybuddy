import { useNavigate } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import { getFormatLabel, getSubformatLabel } from '../utils/formats';
import './Pages.css';

const Home = () => {
  const { projects, loadProject } = useProjects();
  const navigate = useNavigate();

  const handleProjectClick = (id) => {
    loadProject(id);
    navigate('/dashboard');
  };

  return (
    <div className="page home-page">
      <div className="welcome-section">
        <h1>Welcome to StoryBuddy</h1>
        <p className="subtitle">Your dramatic development companion</p>
        <p className="description">
          StoryBuddy guides you from the first spark of an idea through a fully broken story
          ready for drafting. It's not a scriptwriting app — it's the thinking space where
          story gets developed, organized, tracked, and refined.
        </p>
        <button className="primary-btn" onClick={() => navigate('/new')}>
          Start New Project
        </button>
      </div>

      {projects.length > 0 && (
        <div className="recent-projects">
          <h2>Your Projects</h2>
          <div className="project-grid">
            {projects.map(project => (
              <div
                key={project.id}
                className="project-card"
                onClick={() => handleProjectClick(project.id)}
              >
                <h3>{project.title}</h3>
                <p className="project-format">
                  {getFormatLabel(project.format)} — {getSubformatLabel(project.format, project.subformat)}
                </p>
                <p className="project-date">Last modified: {project.modified}</p>
                {project.spark && (
                  <p className="project-spark">"{project.spark.substring(0, 100)}..."</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
