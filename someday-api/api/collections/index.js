import express from 'express';
import asyncHandler from 'express-async-handler';
import Collection from './collectionModel';
import Item from '../items/itemModel';

const router = express.Router();

// Get all collections for the authenticated user
router.get('/', asyncHandler(async (req, res) => {
  const collections = await Collection.find({ userId: req.user._id })
    .populate('items')
    .sort({ updatedAt: -1 });
  res.status(200).json(collections);
}));

// Create a new collection
router.post('/', asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ code: 400, msg: 'Collection name is required' });
  }

  const existing = await Collection.findOne({ userId: req.user._id, name: name.trim() });
  if (existing) {
    return res.status(409).json({ code: 409, msg: 'Collection with that name already exists' });
  }

  const collection = new Collection({
    name: name.trim(),
    userId: req.user._id,
    items: []
  });
  await collection.save();
  res.status(201).json({ ...collection.toObject(), code: 201 });
}));

// Rename a collection
router.put('/:id', asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ code: 400, msg: 'Collection name is required' });
  }

  const collection = await Collection.findOne({ _id: req.params.id, userId: req.user._id });
  if (!collection) {
    return res.status(404).json({ code: 404, msg: 'Collection not found' });
  }

  const nameExists = await Collection.findOne({
    userId: req.user._id,
    name: name.trim(),
    _id: { $ne: req.params.id }
  });
  if (nameExists) {
    return res.status(409).json({ code: 409, msg: 'Collection with that name already exists' });
  }

  collection.name = name.trim();
  await collection.save();
  res.status(200).json(collection);
}));

// Delete a collection (doesn't delete the items themselves)
router.delete('/:id', asyncHandler(async (req, res) => {
  const result = await Collection.deleteOne({ _id: req.params.id, userId: req.user._id });
  if (result.deletedCount) {
    res.status(204).json();
  } else {
    res.status(404).json({ code: 404, msg: 'Collection not found' });
  }
}));

// Add an item to a collection
router.put('/:id/items', asyncHandler(async (req, res) => {
  const { itemId } = req.body;
  const collection = await Collection.findOne({ _id: req.params.id, userId: req.user._id });
  if (!collection) {
    return res.status(404).json({ code: 404, msg: 'Collection not found' });
  }

  // Ensure the item belongs to the user
  const item = await Item.findOne({ _id: itemId, userId: req.user._id });
  if (!item) {
    return res.status(404).json({ code: 404, msg: 'Item not found' });
  }

  if (collection.items.includes(itemId)) {
    return res.status(409).json({ code: 409, msg: 'Item already in collection' });
  }

  collection.items.push(itemId);
  await collection.save();
  await collection.populate('items');
  res.status(200).json(collection);
}));

// Remove an item from a collection
router.delete('/:id/items/:itemId', asyncHandler(async (req, res) => {
  const collection = await Collection.findOne({ _id: req.params.id, userId: req.user._id });
  if (!collection) {
    return res.status(404).json({ code: 404, msg: 'Collection not found' });
  }

  const initialLen = collection.items.length;
  collection.items = collection.items.filter(
    id => id.toString() !== req.params.itemId
  );
  if (collection.items.length === initialLen) {
    return res.status(404).json({ code: 404, msg: 'Item not in collection' });
  }

  await collection.save();
  await collection.populate('items');
  res.status(200).json(collection);
}));

export default router;