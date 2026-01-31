const express = require('express');
const Task = require('../models/Task');
// const auth = require('../middleware/auth');  // Commented out for testing

const router = express.Router();

// GET all tasks (with filter by status)
router.get('/', async (req, res) => {  // Removed 'auth' for testing
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};  // Removed userId filter
    const tasks = await Task.find(filter);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create task
router.post('/', async (req, res) => {  // Removed 'auth' for testing
  try {
    const { title, description, status } = req.body;
    const task = new Task({ title, description, status });  // Removed userId
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update task
router.put('/:id', async (req, res) => {  // Removed 'auth' for testing
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE task
router.delete('/:id', async (req, res) => {  // Removed 'auth' for testing
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;