import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Header from './header/header';
import Footer from './footer/Footer';
import Item_Input from './planner/project-items';
import ProjectColumn from './planner/ProjectColumn';
import './App.css';

function App() {
  const [plans, setPlans] = useState([]);
  const [tasks, setTasks] = useState([]); // All tasks for all projects
  const [userData, setUserData] = useState({ name: '', surname: '', role: '' });
  const [draggedProject, setDraggedProject] = useState(null);

  const navigate = useNavigate();

  // Fetch User Data
  useEffect(() => {
    fetch('http://127.0.0.1:8000/user-profile')
      .then(response => {
        if (!response.ok) throw new Error("Backend not reachable");
        return response.json();
      })
      .then(data => setUserData(data))
      .catch(err => console.error("Error fetching user:", err));
  }, []);

  // Fetch Projects
  useEffect(() => {
    fetch('http://127.0.0.1:8000/projects/')
      .then(response => {
        if (!response.ok) throw new Error("Backend not reachable");
        return response.json();
      })
      .then(data => setPlans(data))
      .catch(err => console.error("Error fetching projects:", err));
  }, []);

  // Fetch Tasks
  useEffect(() => {
    fetch('http://127.0.0.1:8000/tasks/')
      .then(response => {
        if (!response.ok) throw new Error("Backend not reachable");
        return response.json();
      })
      .then(data => setTasks(data))
      .catch(err => console.error("Error fetching tasks:", err));
  }, []);

  // Organize plans by status
  const plannedProjects = plans.filter(p => !p.status || p.status === 'Planned');
  const activeProjects = plans.filter(p => p.status === 'Active');
  const problematicProjects = plans.filter(p => p.status === 'Problematic');

  const handleAddPlan = (projectData) => {
    // eslint-disable-next-line no-unused-vars
    const { id, ...dataToSend } = projectData;
    dataToSend.status = 'Planned';

    fetch('http://127.0.0.1:8000/projects/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataToSend),
    })
      .then(response => {
        if (!response.ok) throw new Error("Failed to create project");
        return response.json();
      })
      .then(newProject => {
        setPlans([...plans, newProject]);
        navigate('/');
      })
      .catch(err => console.error("Error creating project:", err));
  };

  // Drag and Drop Handlers
  const handleDragStart = (e, project) => {
    setDraggedProject(project);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    if (!draggedProject) return;

    // Store the old plans for potential revert
    const oldPlans = [...plans];

    // Update local state immediately for UI responsiveness
    const updatedPlans = plans.map(p =>
      p.id === draggedProject.id ? { ...p, status: targetStatus } : p
    );
    setPlans(updatedPlans);

    // Update backend via PATCH request
    fetch(`http://127.0.0.1:8000/projects/${draggedProject.id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: targetStatus }),
    })
      .then(response => {
        if (!response.ok) {
          console.error("Failed to update project status");
          setPlans(oldPlans); // Revert on failure
          throw new Error("Failed to update");
        }
        return response.json();
      })
      .then(data => {
        console.log(`Project ${draggedProject.id} moved to ${targetStatus}`);
      })
      .catch(err => {
        console.error("Error updating project:", err);
        setPlans(oldPlans); // Revert on error
      });

    setDraggedProject(null);
  };

  const handleDelete = (projectId) => {
    // Call DELETE endpoint
    fetch(`http://127.0.0.1:8000/projects/${projectId}`, {
      method: 'DELETE',
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to delete project");
        }
        return response.json();
      })
      .then(() => {
        // Remove from local state
        setPlans(plans.filter(p => p.id !== projectId));
        console.log(`Project ${projectId} deleted successfully`);
      })
      .catch(err => {
        console.error("Error deleting project:", err);
        alert("Не удалось удалить проект");
      });
  };

  // Task handlers
  const handleTaskToggle = (taskId, newStatus) => {
    fetch(`http://127.0.0.1:8000/tasks/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
      .then(response => response.json())
      .then(updatedTask => {
        setTasks(tasks.map(t => t.id === taskId ? updatedTask : t));
      })
      .catch(err => console.error("Error updating task:", err));
  };

  const handleTaskAdd = (projectId, title) => {
    fetch('http://127.0.0.1:8000/tasks/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        project_id: projectId,
        status: 'Pending'
      }),
    })
      .then(response => response.json())
      .then(newTask => {
        setTasks([...tasks, newTask]);
      })
      .catch(err => console.error("Error adding task:", err));
  };

  const handleTaskDelete = (taskId) => {
    fetch(`http://127.0.0.1:8000/tasks/${taskId}`, {
      method: 'DELETE',
    })
      .then(response => response.json())
      .then(() => {
        setTasks(tasks.filter(t => t.id !== taskId));
      })
      .catch(err => console.error("Error deleting task:", err));
  };

  // Helper to get tasks for a specific project
  const getTasksForProject = (projectId) => {
    return tasks.filter(t => t.project_id === projectId);
  };

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={
          <>
            <Header user={userData} />
            <main className="dashboard-content">
              <div className="actions-bar">
                <Link to="/add">
                  <button className="add-project-btn">
                    <span className="material-icons">add</span>
                    Сгенерировать план
                  </button>
                </Link>
              </div>

              <div className="main-grid">
                <ProjectColumn
                  title="План проектов"
                  plans={plannedProjects}
                  id="Planned"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragStart={handleDragStart}
                  onDelete={handleDelete}
                  getTasksForProject={getTasksForProject}
                  onTaskToggle={handleTaskToggle}
                  onTaskAdd={handleTaskAdd}
                  onTaskDelete={handleTaskDelete}
                />
                <ProjectColumn
                  title="Фактическое исполнение"
                  plans={activeProjects}
                  id="Active"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragStart={handleDragStart}
                  onDelete={handleDelete}
                  getTasksForProject={getTasksForProject}
                  onTaskToggle={handleTaskToggle}
                  onTaskAdd={handleTaskAdd}
                  onTaskDelete={handleTaskDelete}
                />
                <ProjectColumn
                  title="Проблемные проекты"
                  plans={problematicProjects}
                  id="Problematic"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragStart={handleDragStart}
                  onDelete={handleDelete}
                  getTasksForProject={getTasksForProject}
                  onTaskToggle={handleTaskToggle}
                  onTaskAdd={handleTaskAdd}
                  onTaskDelete={handleTaskDelete}
                />
              </div>
            </main>
            <Footer />
          </>
        } />

        <Route path="/add" element={
          <>
            <Header user={userData} />
            <div className="page-container">
              <Item_Input onAddPlan={handleAddPlan} />
            </div>
            <Footer />
          </>
        } />
      </Routes>
    </div>
  );
}

export default App;