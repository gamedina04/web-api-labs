import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const ItemSchema = new Schema({
  title:  { type: String, required: true },
  description:  String,
  price: Number,
  bought: Boolean,
  urgency: { type: String, enum: ["Nice to have", "Want", "Need"], required: true },
  created_at: Date,
  updated_at: Date,
  // Public items appear for the unauthenticated and private items for authenticated users
  visibility: { type: String, enum: ["public", "private"], default: "private" },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
},
});

const priceValidator = function(price) {
  // Only validate when a price is actually provided
  return price === undefined || price === null || (typeof price === 'number' && price >= 0);
};
ItemSchema.path('price').validate(priceValidator, 'Price must be a positive number');

// Ensure private items have an owner before saving
ItemSchema.pre('save', function() {
  if (this.visibility === 'private' && !this.userId) {
    throw new Error('Private items must belong to a user');
  }
});

export default mongoose.model('Item', ItemSchema);
