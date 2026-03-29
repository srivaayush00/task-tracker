const pool = require('../db');

/**
 * GET /api/tasks
 * Returns all tasks belonging to the authenticated user, newest first.
 */
const getTasks = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, title, description, status, created_at, updated_at
       FROM tasks
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.user.userId]
    );
    res.json({ tasks: result.rows });
  } catch (err) {
    console.error('Get tasks error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * POST /api/tasks
 * Creates a new task for the authenticated user.
 */
const createTask = async (req, res) => {
  const { title, description } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO tasks (user_id, title, description, status)
       VALUES ($1, $2, $3, 'pending')
       RETURNING id, title, description, status, created_at, updated_at`,
      [req.user.userId, title.trim(), description ? description.trim() : null]
    );
    res.status(201).json({ task: result.rows[0] });
  } catch (err) {
    console.error('Create task error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * PUT /api/tasks/:id
 * Partial update — any combination of title, description, or status.
 * Only the task owner can update it.
 */
const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  if (status && !['pending', 'completed'].includes(status)) {
    return res.status(400).json({ error: 'Status must be "pending" or "completed"' });
  }

  try {
    // Verify the task exists and belongs to this user
    const existing = await pool.query(
      'SELECT id, title, description, status FROM tasks WHERE id = $1 AND user_id = $2',
      [id, req.user.userId]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const current = existing.rows[0];

    // Merge incoming fields with existing values — allows partial updates
    const updatedTitle = title !== undefined ? title.trim() : current.title;
    const updatedDescription = description !== undefined ? description : current.description;
    const updatedStatus = status !== undefined ? status : current.status;

    if (!updatedTitle) {
      return res.status(400).json({ error: 'Title cannot be empty' });
    }

    const result = await pool.query(
      `UPDATE tasks
       SET title = $1, description = $2, status = $3, updated_at = NOW()
       WHERE id = $4 AND user_id = $5
       RETURNING id, title, description, status, created_at, updated_at`,
      [updatedTitle, updatedDescription, updatedStatus, id, req.user.userId]
    );

    res.json({ task: result.rows[0] });
  } catch (err) {
    console.error('Update task error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * DELETE /api/tasks/:id
 * Deletes a task. Only the task owner can delete it.
 */
const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, req.user.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error('Delete task error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
