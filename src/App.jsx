import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProjectProvider } from './context/ProjectContext';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import NewProject from './pages/NewProject';
import Dashboard from './pages/Dashboard';
import Spark from './pages/Spark';
import World from './pages/World';
import Characters from './pages/Characters';
import Theme from './pages/Theme';
import Structure from './pages/Structure';
import Scenes from './pages/Scenes';
import Revision from './pages/Revision';
import Loglines from './pages/Loglines';
import './App.css';

function App() {
  return (
    <ProjectProvider>
      <BrowserRouter>
        <div className="app">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/new" element={<NewProject />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/spark" element={<Spark />} />
              <Route path="/world" element={<World />} />
              <Route path="/characters" element={<Characters />} />
              <Route path="/theme" element={<Theme />} />
              <Route path="/structure" element={<Structure />} />
              <Route path="/scenes" element={<Scenes />} />
              <Route path="/revision" element={<Revision />} />
              <Route path="/loglines" element={<Loglines />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ProjectProvider>
  );
}

export default App;
