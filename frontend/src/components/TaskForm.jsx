import { useState, useEffect } from 'react';

/**
 * Reusable form for creating and editing tasks.
 *
 * Props:
 *   initialData  — task object when editing, null when creating
 *   onSubmit     — called with { title, description } on submit
 *   onCancel     — called when the user cancels
 *   loading      — disables the submit button while the API call is in flight
 */
function TaskForm({ initialData, onSubmit, onCancel, loading }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Populate fields when editing, or reset when switching to create mode
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), description: description.trim() });
  };

  const isEditing = Boolean(initialData);

  return (
    <div className="task-form-card">
      <h2>{isEditing ? 'Edit Task' : 'New Task'}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="task-title">Title *</label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            required
            autoFocus
          />
        </div>

        <div className="form-group">
          <label htmlFor="task-desc">Description</label>
          <textarea
            id="task-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional details..."
            rows={3}
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : isEditing ? 'Update Task' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;
