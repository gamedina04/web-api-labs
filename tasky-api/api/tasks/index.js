import express from 'express';
import Task from './taskModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// create a task
router.post('/', asyncHandler(async (req, res) => {
    const { visibility, title, description, deadline, priority } = req.body;
    const task = await Task({
        visibility: visibility === 'public' ? 'public' : 'private',
        userId: req.user._id,
        title,
        description,
        deadline,
        priority,
    }).save();
    res.status(201).json(task);
}));

// update task, only possible by the owner
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Task.updateOne({
        _id: req.params.id,
        userId: req.user._id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'Task Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Task' });
    }
});

// delete task, once again only possible through the owner
router.delete('/:id', async (req, res) => {
    const result = await Task.deleteOne({
        _id: req.params.id,
        userId: req.user._id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Task' });
    }
});

// get an user's tasks, public included
router.get('/user/:uid', async (req, res) => {
    const tasks = await Task.find({
        userId: `${req.params.uid}`,
    }).populate('userId', 'username');
    res.status(200).json(tasks);
});


export default router;
