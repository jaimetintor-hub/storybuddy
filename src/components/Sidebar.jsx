import { NavLink, useNavigate } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import './Sidebar.css';

const Sidebar = () => {
  const { projects, currentProject, loadProject, removeProject } = useProjects();
  const navigate = useNavigate();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '◇' },
    { path: '/spark', label: 'Spark & Kernel', icon: '✦' },
    { path: '/world', label: 'World & Influences', icon: '◐' },
    { path: '/characters', label: 'Characters', icon: '◎' },
    { path: '/theme', label: 'Theme', icon: '◈' },
    { path: '/structure', label: 'Structure', icon: '▤' },
    { path: '/scenes', label: 'Scenes', icon: '▢' },
    { path: '/revision', label: 'Revision', icon: '↻' },
    { path: '/loglines', label: 'Loglines', icon: '¶' }
  ];

  const handleProjectSelect = (id) => {
    loadProject(id);
    navigate('/dashboard');
  };

  const handleDeleteProject = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Delete this project? This cannot be undone.')) {
      removeProject(id);
      if (currentProject?.id === id) {
        navigate('/');
      }
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="logo">StoryBuddy</h1>
      </div>

      <div className="sidebar-section">
        <div className="section-header">
          <span>Projects</span>
          <NavLink to="/new" className="new-project-btn" title="New Project">+</NavLink>
        </div>
        <ul className="project-list">
          {projects.map(project => (
            <li
              key={project.id}
              className={`project-item ${currentProject?.id === project.id ? 'active' : ''}`}
              onClick={() => handleProjectSelect(project.id)}
            >
              <span className="project-title">{project.title}</span>
              <button
                className="delete-btn"
                onClick={(e) => handleDeleteProject(e, project.id)}
                title="Delete project"
              >
                ×
              </button>
            </li>
          ))}
          {projects.length === 0 && (
            <li className="no-projects">No projects yet</li>
          )}
        </ul>
      </div>

      {currentProject && (
        <nav className="sidebar-nav">
          <div className="section-header">Navigation</div>
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}

      <div className="sidebar-footer">
        {currentProject && (
          <div className="current-project-info">
            <small>Working on:</small>
            <strong>{currentProject.title}</strong>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
