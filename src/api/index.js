const express = require('express');
const db = require('./db');
const logger = require('./logger');

const app = express();
const PORT = process.env.PORT || 3001;

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info('HTTP request', {
      method: req.method,
      path: req.path,
      status: res.statusCode,
      duration_ms: duration,
    });
  });
  next();
});

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// GET /tasks — list all tasks
app.get('/tasks', async (_req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM tasks ORDER BY created_at ASC');
    res.json(rows);
  } catch (err) {
    logger.error('Failed to fetch tasks', { error: err.message, stack: err.stack });
    next(err);
  }
});

// POST /tasks — create a task
app.post('/tasks', async (req, res, next) => {
  try {
    const { title } = req.body;
    if (!title || typeof title !== 'string' || !title.trim()) {
      logger.warn('Invalid task creation attempt', { body: req.body });
      return res.status(400).json({ error: 'title is required' });
    }
    const { rows } = await db.query(
      'INSERT INTO tasks (title) VALUES ($1) RETURNING *',
      [title.trim()]
    );
    logger.info('Task created', { task_id: rows[0].id, title: rows[0].title });
    res.status(201).json(rows[0]);
  } catch (err) {
    logger.error('Failed to create task', { error: err.message, stack: err.stack, body: req.body });
    next(err);
  }
});

// PATCH /tasks/:id — update a task (complete/uncomplete or rename)
app.patch('/tasks/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    
    if (isNaN(id)) {
      logger.warn('Invalid task ID', { id: req.params.id });
      return res.status(400).json({ error: 'Invalid task ID' });
    }
    
    const { completed, title } = req.body;

    const { rows } = await db.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (rows.length === 0) {
      logger.warn('Task not found', { task_id: id });
      return res.status(404).json({ error: 'Not found' });
    }

    const current = rows[0];
    const newCompleted = completed !== undefined ? Boolean(completed) : current.completed;
    const newTitle = title !== undefined ? title.trim() : current.title;

    const { rows: updated } = await db.query(
      'UPDATE tasks SET completed = $1, title = $2 WHERE id = $3 RETURNING *',
      [newCompleted, newTitle, id]
    );
    
    logger.info('Task updated', { 
      task_id: id, 
      completed: newCompleted, 
      title: newTitle 
    });
    
    res.json(updated[0]);
  } catch (err) {
    logger.error('Failed to update task', { 
      error: err.message, 
      stack: err.stack, 
      task_id: req.params.id,
      body: req.body 
    });
    next(err);
  }
});

// Centralized error handling middleware
// Must be defined after all routes
app.use((err, req, res, next) => {
  // If headers already sent, delegate to default Express error handler
  if (res.headersSent) {
    return next(err);
  }

  // Log the error
  logger.error('Unhandled error in request', {
    error: err.message,
    stack: err.stack,
    method: req.method,
    path: req.path,
  });

  // Send error response
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

app.listen(PORT, () => {
  logger.info('API server started', { port: PORT });
});
