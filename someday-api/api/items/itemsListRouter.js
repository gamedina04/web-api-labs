import express from 'express';
import Item from './itemModel';

// Public listing mounted on '/api/items' before the authenticate middleware
const itemsListRouter = express.Router(); // eslint-disable-line

itemsListRouter.get('/', async (req, res) => {
  const items = await Item.find({ visibility: 'public' }).populate('userId', 'username');
  res.status(200).json(items);
});

export default itemsListRouter;