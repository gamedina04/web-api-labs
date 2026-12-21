import express from 'express';
import Item from './itemModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// create an item
router.post('/', asyncHandler(async (req, res) => {
    const { visibility, title, description, price, urgency } = req.body;
    const item = await Item({
        visibility: visibility === 'public' ? 'public' : 'private',
        userId: req.user._id,
        title,
        description,
        price: price === '' || price === undefined ? undefined : Number(price),
        urgency,
        bought: false,
    }).save();
    res.status(201).json(item);
}));

// update item, only possible by the owner
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Item.updateOne({
        _id: req.params.id,
        userId: req.user._id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'Item Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Item' });
    }
});

// delete item, once again only possible through the owner
router.delete('/:id', async (req, res) => {
    const result = await Item.deleteOne({
        _id: req.params.id,
        userId: req.user._id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Item' });
    }
});

// get a user's items, public included
router.get('/user/:uid', async (req, res) => {
    const items = await Item.find({
        userId: `${req.params.uid}`,
    }).populate('userId', 'username');
    res.status(200).json(items);
});


export default router;
