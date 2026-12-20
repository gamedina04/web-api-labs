import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const TaskSchema = new Schema({
  title:  { type: String, required: true },
  description:  String,
  deadline: Date,
  done: Boolean,
  priority: {type: String, enum: ["Low","Medium","High"], required: true },
  created_at: Date,
  updated_at: Date,
  // Public tasks appear for the unauthenticated and private tasks appear for authenticated users
  visibility: { type: String, enum: ["public", "private"], default: "private" },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
},
});

const dateValidator = function(date) {
  return date > new Date();
};
TaskSchema.path('deadline').validate(dateValidator);

// Ensure private tasks have an owner before saving
TaskSchema.pre('save', function() {
  if (this.visibility === 'private' && !this.userId) {
    throw new Error('Private tasks must belong to a user');
  }
});

export default mongoose.model('Task', TaskSchema);
