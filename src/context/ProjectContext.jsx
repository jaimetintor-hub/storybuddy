import { createContext, useContext, useState, useEffect } from 'react';
import { getProjects, saveProject, deleteProject, getProject } from '../utils/storage';

const ProjectContext = createContext(null);

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    const loaded = getProjects();
    setProjects(loaded);
  }, []);

  const refreshProjects = () => {
    const loaded = getProjects();
    setProjects(loaded);
  };

  const loadProject = (id) => {
    const project = getProject(id);
    setCurrentProject(project);
    return project;
  };

  const updateProject = (updates) => {
    if (!currentProject) return;

    const updated = { ...currentProject, ...updates };
    setCurrentProject(updated);
    saveProject(updated);
    refreshProjects();
  };

  const updateProjectField = (field, value) => {
    if (!currentProject) return;

    const updated = { ...currentProject, [field]: value };
    setCurrentProject(updated);
    saveProject(updated);
    refreshProjects();
  };

  const updateNestedField = (parent, field, value) => {
    if (!currentProject) return;

    const updated = {
      ...currentProject,
      [parent]: {
        ...currentProject[parent],
        [field]: value
      }
    };
    setCurrentProject(updated);
    saveProject(updated);
    refreshProjects();
  };

  const addProject = (project) => {
    saveProject(project);
    refreshProjects();
    setCurrentProject(project);
  };

  const removeProject = (id) => {
    deleteProject(id);
    refreshProjects();
    if (currentProject?.id === id) {
      setCurrentProject(null);
    }
  };

  return (
    <ProjectContext.Provider value={{
      projects,
      currentProject,
      loadProject,
      updateProject,
      updateProjectField,
      updateNestedField,
      addProject,
      removeProject,
      refreshProjects
    }}>
      {children}
    </ProjectContext.Provider>
  );
};
