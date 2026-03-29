import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getTasks, createTask, updateTask, deleteTask } from '../api/tasks';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';

function Dashboard() {
  const { token } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Controls whether the task form is visible
  const [showForm, setShowForm] = useState(false);
  // When set, the form is in edit mode pre-filled with this task
  const [editingTask, setEditingTask] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks(token);
      setTasks(data.tasks);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData) => {
    try {
      setFormLoading(true);
      const data = await createTask(token, formData);
      setTasks((prev) => [data.task, ...prev]); // prepend so newest is first
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (formData) => {
    try {
      setFormLoading(true);
      const data = await updateTask(token, editingTask.id, formData);
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? data.task : t))
      );
      closeForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTask(token, id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (task) => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    try {
      const data = await updateTask(token, task.id, { status: newStatus });
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? data.task : t))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="page">
      <Navbar />

      <main className="dashboard-main">
        <div className="dashboard-container">

          <div className="dashboard-header">
            <h1>My Tasks</h1>
            {!showForm && (
              <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                + New Task
              </button>
            )}
          </div>

          {error && (
            <div className="error-banner">
              <span>{error}</span>
              <button className="error-close" onClick={() => setError('')}>×</button>
            </div>
          )}

          {/* The form key forces a clean unmount/remount when switching between
              create and edit modes, so stale state never leaks between tasks. */}
          {showForm && (
            <TaskForm
              key={editingTask ? editingTask.id : 'new'}
              initialData={editingTask}
              onSubmit={editingTask ? handleUpdate : handleCreate}
              onCancel={closeForm}
              loading={formLoading}
            />
          )}

          {loading ? (
            <p className="loading-text">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Hit <strong>+ New Task</strong> to get started.</p>
            </div>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default Dashboard;
