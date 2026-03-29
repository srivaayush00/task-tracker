/**
 * Displays a single task with its details and action buttons.
 *
 * Props:
 *   task     — the task object
 *   onEdit   — called with the task when the user clicks Edit
 *   onDelete — called with task.id when the user clicks Delete
 *   onToggle — called with the task when the user toggles completion
 */
function TaskCard({ task, onEdit, onDelete, onToggle }) {
  const isCompleted = task.status === 'completed';

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  return (
    <div className={`task-card${isCompleted ? ' task-card--completed' : ''}`}>
      <div className="task-card-body">
        <div className="task-card-top">
          <h3 className="task-title">{task.title}</h3>
          <span className={`badge badge--${isCompleted ? 'completed' : 'pending'}`}>
            {task.status}
          </span>
        </div>

        {task.description && (
          <p className="task-description">{task.description}</p>
        )}

        <span className="task-date">Created {formatDate(task.created_at)}</span>
      </div>

      <div className="task-card-actions">
        <button
          className="btn btn-sm btn-ghost"
          onClick={() => onToggle(task)}
          title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
        >
          {isCompleted ? '↩ Reopen' : '✓ Done'}
        </button>

        <button
          className="btn btn-sm btn-ghost"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
