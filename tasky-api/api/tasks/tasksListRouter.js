import express from 'express';
import Task from './taskModel';

// Public listing mounted on '/api/tasks' before the authenticate middleware
const tasksListRouter = express.Router(); // eslint-disable-line

tasksListRouter.get('/', async (req, res) => {
  const tasks = await Task.find({ visibility: 'public' }).populate('userId', 'username');
  res.status(200).json(tasks);
});

export default tasksListRouter;