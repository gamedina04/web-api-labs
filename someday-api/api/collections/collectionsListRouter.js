import express from 'express';
import asyncHandler from 'express-async-handler';
import { optionalAuth } from '../../authenticate';
import Collection from './collectionModel';

// Listing for GET '/api/collections' is mounted before the authenticate-protected collections router
const collectionsListRouter = express.Router(); // eslint-disable-line

collectionsListRouter.get('/', optionalAuth, asyncHandler(async (req, res) => {
  if (req.user) {
    // Logged-in users get their own collections (any visibility)
    const own = await Collection.find({ userId: req.user._id })
      .populate('items')
      .sort({ updatedAt: -1 });
    return res.status(200).json(own);
  }

  // Guests only see public collections and items must match the collection's privacy so only public items are shown inside them
  const collections = await Collection.find({ visibility: 'public' })
    .populate({
      path: 'items',
      match: { visibility: 'public' }
    })
    .sort({ updatedAt: -1 });
  res.status(200).json(collections);
}));

export default collectionsListRouter;