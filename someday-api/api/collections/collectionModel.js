import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const CollectionSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  items: [{ type: Schema.Types.ObjectId, ref: 'Item' }],
  // Public collections appear in the unauthenticated listing, like public items
  visibility: { type: String, enum: ["public", "private"], default: "private" },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Prevent duplicate collection names per user
CollectionSchema.index({ userId: 1, name: 1 }, { unique: true });

CollectionSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

export default mongoose.model('Collection', CollectionSchema);